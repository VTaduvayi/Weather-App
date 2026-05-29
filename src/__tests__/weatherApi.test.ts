import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { fetchWeatherByCity, fetchForecasts, WeatherApiError, resetCaches } from '../features/weather/api/weatherApi';

const VALID_KEY = 'a'.repeat(32);

const mockWeatherPayload = {
  name: 'Berlin',
  sys: { country: 'DE', sunrise: 1700000000, sunset: 1700040000 },
  main: { temp: 15.6, feels_like: 13.2, temp_min: 12, temp_max: 18, humidity: 72, pressure: 1013 },
  weather: [{ description: 'clear sky', icon: '01d' }],
  wind: { speed: 4.2 },
  visibility: 10000,
  timezone: 3600,
};

const mockForecastPayload = {
  list: Array.from({ length: 8 }, (_, i) => ({
    dt: 1700000000 + i * 10800,
    main: { temp: 15 + i },
    weather: [{ description: 'clear', icon: '01d' }],
  })),
};

globalThis.fetch = vi.fn();

beforeEach(() => { resetCaches(); });
afterEach(() => { vi.clearAllMocks(); });

describe('fetchWeatherByCity', () => {
  it('returns mapped WeatherData on success', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true, json: async () => mockWeatherPayload,
    } as Response);

    const data = await fetchWeatherByCity('Berlin', VALID_KEY);
    expect(data.city).toBe('Berlin');
    expect(data.country).toBe('DE');
    expect(data.temperature).toBe(16);
    expect(data.windSpeed).toBe(15); // 4.2 m/s → km/h rounded
    expect(data.icon).toBe('01d');
  });

  it('serves from cache on second identical call', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true, json: async () => mockWeatherPayload,
    } as Response);

    await fetchWeatherByCity('Berlin', VALID_KEY);
    await fetchWeatherByCity('Berlin', VALID_KEY);
    // fetch should be called only once (second hit is cached)
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('throws WeatherApiError with 404 for unknown city', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: false, status: 404, json: async () => ({}),
    } as Response);

    await expect(fetchWeatherByCity('Nopeville', VALID_KEY))
      .rejects.toThrow(WeatherApiError);
  });

  it('throws WeatherApiError with 401 for bad key', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: false, status: 401, json: async () => ({}),
    } as Response);

    await expect(fetchWeatherByCity('Berlin', VALID_KEY))
      .rejects.toThrow('Invalid API key');
  });

  it('sanitises icon code in response', async () => {
    const payload = { ...mockWeatherPayload, weather: [{ description: 'clear', icon: '../evil' }] };
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true, json: async () => payload,
    } as Response);

    const data = await fetchWeatherByCity('Paris', VALID_KEY);
    expect(data.icon).toBe('01d'); // falls back to safe default
  });
});

describe('fetchForecasts', () => {
  it('returns both forecast points and daily aggregation', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true, json: async () => mockForecastPayload,
    } as Response);

    const { forecast, daily } = await fetchForecasts('Berlin', VALID_KEY);
    expect(forecast).toHaveLength(8);
    expect(forecast[0].temp).toBe(15);
    expect(forecast[0].icon).toBe('01d');
    expect(daily.length).toBeGreaterThan(0);
  });

  it('returns empty arrays on non-ok response', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({ ok: false, status: 500 } as Response);
    const { forecast, daily } = await fetchForecasts('Berlin', VALID_KEY);
    expect(forecast).toEqual([]);
    expect(daily).toEqual([]);
  });
});
