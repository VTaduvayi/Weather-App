import { WeatherData, ForecastPoint, DailyForecast, CitySuggestion } from '../types/weather';
import { sanitiseCity } from '../../../shared/utils/sanitise';
import { safeIcon } from '../utils/formatters';
import { MemoryCache, RateLimiter } from '../utils/cache';

const BASE = 'https://api.openweathermap.org/data/2.5';
const GEO  = 'https://api.openweathermap.org/geo/1.0';

const weatherCache  = new MemoryCache<WeatherData>(2 * 60_000);
const forecastCache = new MemoryCache<ForecastPoint[]>(15 * 60_000);
const dailyCache    = new MemoryCache<DailyForecast[]>(30 * 60_000);
const geoCache      = new MemoryCache<CitySuggestion[]>(2 * 60_000);
const limiter       = new RateLimiter(20, 60_000);

export class WeatherApiError extends Error {
  constructor(message: string, public readonly statusCode?: number) {
    super(message); this.name = 'WeatherApiError';
  }
}

export const resetCaches = (): void => {
  weatherCache.clear(); forecastCache.clear(); dailyCache.clear(); geoCache.clear();
};


const apiFetch = async (url: string, city: string, timeout = 10_000): Promise<Response> => {
  if (!limiter.allow()) {
    const wait = Math.ceil(limiter.retryAfterMs() / 1000);
    throw new WeatherApiError(`Too many requests. Please wait ${wait}s.`, 429);
  }
  const res = await fetch(url, { signal: AbortSignal.timeout(timeout) });
  if (res.ok) return res;

  const body = await res.json().catch(() => ({}));
  const msg: string = body?.message ?? '';
  if (res.status === 404) throw new WeatherApiError(`City "${city}" not found.`, 404);
  if (res.status === 401) throw new WeatherApiError('Invalid API key.', 401);
  if (res.status === 429) throw new WeatherApiError('API quota exceeded. Try again later.', 429);
  throw new WeatherApiError(msg || `Server error (${res.status}).`, res.status);
};

const buildUrl = (path: string, params: Record<string, string>) => {
  const qs = new URLSearchParams(params).toString();
  return `${path}?${qs}`;
};

// ── Mappers ──────────────────────────────────────────────────────────

const mapWeather = (d: any): WeatherData => ({
  city:        String(d.name ?? ''),
  country:     String(d.sys?.country ?? ''),
  temperature: Math.round(d.main?.temp ?? 0),
  feelsLike:   Math.round(d.main?.feels_like ?? 0),
  description: String(d.weather?.[0]?.description ?? ''),
  icon:        safeIcon(String(d.weather?.[0]?.icon ?? '01d')),
  humidity:    Number(d.main?.humidity ?? 0),
  windSpeed:   Math.round((d.wind?.speed ?? 0) * 3.6),
  minTemp:     Math.round(d.main?.temp_min ?? 0),
  maxTemp:     Math.round(d.main?.temp_max ?? 0),
  sunrise:     Number(d.sys?.sunrise ?? 0),
  sunset:      Number(d.sys?.sunset ?? 0),
  timezone:    Number(d.timezone ?? 0),
  fetchedAt:   Date.now(),
});

const mapForecastPoints = (list: any[]): ForecastPoint[] =>
  list.map(item => ({
    time:        Number(item.dt ?? 0),
    temp:        Math.round(item.main?.temp ?? 0),
    icon:        safeIcon(String(item.weather?.[0]?.icon ?? '01d')),
    description: String(item.weather?.[0]?.description ?? ''),
  }));

const aggregateDaily = (list: any[]): DailyForecast[] => {
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const groups = new Map<string, { temps: number[]; icons: string[]; desc: string[]; pops: number[]; ts: number }>();

  for (const item of list) {
    const d = new Date(item.dt * 1000);
    const key = d.toDateString();
    if (!groups.has(key)) groups.set(key, { temps: [], icons: [], desc: [], pops: [], ts: item.dt });
    const entry = groups.get(key)!;
    entry.temps.push(Math.round(item.main?.temp ?? 0));
    entry.icons.push(safeIcon(String(item.weather?.[0]?.icon ?? '01d')));
    entry.desc.push(String(item.weather?.[0]?.description ?? ''));
    entry.pops.push(item.pop ?? 0);
  }

  return [...groups.values()].slice(0, 7).map(({ temps, icons, desc, pops, ts }) => {
    const d = new Date(ts * 1000);
    const isToday = new Date().toDateString() === d.toDateString();
    // Deduplicate icons by base code (first 2 chars), keep up to 2 distinct
    const uniqueIcons: string[] = [];
    const seen = new Set<string>();
    for (const ic of icons) {
      const base = ic.slice(0, 2);
      if (!seen.has(base)) { seen.add(base); uniqueIcons.push(ic); }
      if (uniqueIcons.length >= 2) break;
    }
    return {
      date:        ts,
      label:       isToday ? 'Today' : DAYS[d.getDay()],
      minTemp:     Math.min(...temps),
      maxTemp:     Math.max(...temps),
      icon:        icons[Math.floor(icons.length / 2)],
      icons:       uniqueIcons,
      description: desc[Math.floor(desc.length / 2)],
      pop:         Math.round(Math.max(...pops) * 100),
    };
  });
};

// ── Public API ───────────────────────────────────────────────────────

export const fetchWeatherByCity = async (rawCity: string, apiKey: string): Promise<WeatherData> => {
  const city = sanitiseCity(rawCity);
  const cached = weatherCache.get(city.toLowerCase());
  if (cached) return cached;

  const url = buildUrl(`${BASE}/weather`, { q: city, appid: apiKey, units: 'metric' });
  const res = await apiFetch(url, city);
  const data = mapWeather(await res.json());
  weatherCache.set(city.toLowerCase(), data);
  return data;
};

export const fetchWeatherByCoords = async (lat: number, lon: number, apiKey: string): Promise<WeatherData> => {
  const cacheKey = `${lat.toFixed(4)},${lon.toFixed(4)}`;
  const cached = weatherCache.get(cacheKey);
  if (cached) return cached;

  const url = buildUrl(`${BASE}/weather`, { lat: String(lat), lon: String(lon), appid: apiKey, units: 'metric' });
  const res = await apiFetch(url, `${lat},${lon}`);
  const data = mapWeather(await res.json());
  weatherCache.set(cacheKey, data);
  return data;
};

export const fetchForecasts = async (
  rawCity: string, apiKey: string,
): Promise<{ forecast: ForecastPoint[]; daily: DailyForecast[] }> => {
  const city = sanitiseCity(rawCity);
  const key = city.toLowerCase();
  const cachedF = forecastCache.get(`forecast:${key}`);
  const cachedD = dailyCache.get(`daily:${key}`);
  if (cachedF && cachedD) return { forecast: cachedF, daily: cachedD };

  const url = buildUrl(`${BASE}/forecast`, { q: city, appid: apiKey, units: 'metric', cnt: '40' });
  try {
    const res = await apiFetch(url, city);
    const list: any[] = (await res.json()).list ?? [];
    const forecast = cachedF ?? mapForecastPoints(list.slice(0, 24));
    const daily = cachedD ?? aggregateDaily(list);
    forecastCache.set(`forecast:${key}`, forecast);
    dailyCache.set(`daily:${key}`, daily);
    return { forecast, daily };
  } catch { return { forecast: cachedF ?? [], daily: cachedD ?? [] }; }
};

export const fetchForecastsByCoords = async (
  lat: number, lon: number, apiKey: string,
): Promise<{ forecast: ForecastPoint[]; daily: DailyForecast[] }> => {
  const key = `${lat.toFixed(4)},${lon.toFixed(4)}`;
  const cachedF = forecastCache.get(`forecast:${key}`);
  const cachedD = dailyCache.get(`daily:${key}`);
  if (cachedF && cachedD) return { forecast: cachedF, daily: cachedD };

  const url = buildUrl(`${BASE}/forecast`, { lat: String(lat), lon: String(lon), appid: apiKey, units: 'metric', cnt: '40' });
  try {
    const res = await apiFetch(url, `${lat},${lon}`);
    const list: any[] = (await res.json()).list ?? [];
    const forecast = cachedF ?? mapForecastPoints(list.slice(0, 24));
    const daily = cachedD ?? aggregateDaily(list);
    forecastCache.set(`forecast:${key}`, forecast);
    dailyCache.set(`daily:${key}`, daily);
    return { forecast, daily };
  } catch { return { forecast: cachedF ?? [], daily: cachedD ?? [] }; }
};

import { deduplicateAndRank } from '../../search/utils/autocomplete';

export const fetchCitySuggestions = async (rawQuery: string, apiKey: string): Promise<CitySuggestion[]> => {
  const query = sanitiseCity(rawQuery);
  if (query.length < 2) return [];
  const cacheKey = `geo:${query.toLowerCase()}`;
  const cached = geoCache.get(cacheKey);
  if (cached) return cached;

  const url = buildUrl(`${GEO}/direct`, { q: query, limit: '10', appid: apiKey });
  const res = await fetch(url, { signal: AbortSignal.timeout(5_000) });
  if (!res.ok) return [];

  const raw: CitySuggestion[] = (await res.json() as any[])
    .map(item => ({
      name: String(item.name ?? ''),
      country: String(item.country ?? ''),
      state: item.state ? String(item.state) : undefined,
      lat: Number(item.lat),
      lon: Number(item.lon),
    }));

  const results = deduplicateAndRank(raw, query, 5);
  geoCache.set(cacheKey, results);
  return results;
};
