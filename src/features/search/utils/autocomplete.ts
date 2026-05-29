import { CitySuggestion } from '../../weather/types/weather';

// ── Normalization ────────────────────────────────────────────────────
// Strips diacritics, lowercases, trims — so "München" → "munchen", "São Paulo" → "sao paulo"
export const normalize = (s: string): string =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

// ── Major cities by approximate population rank ──────────────────────
// Used as a tiebreaker — cities in this set get a score boost
const MAJOR_CITIES = new Set([
  'tokyo', 'delhi', 'shanghai', 'sao paulo', 'mumbai', 'beijing', 'cairo',
  'dhaka', 'mexico city', 'osaka', 'karachi', 'chongqing', 'istanbul',
  'buenos aires', 'kolkata', 'kinshasa', 'lagos', 'manila', 'rio de janeiro',
  'guangzhou', 'lahore', 'shenzhen', 'bangalore', 'moscow', 'paris',
  'bogota', 'jakarta', 'lima', 'bangkok', 'london', 'new york', 'hyderabad',
  'nagoya', 'chennai', 'hangzhou', 'sydney', 'toronto', 'berlin', 'madrid',
  'chicago', 'singapore', 'dubai', 'los angeles', 'rome', 'amsterdam',
  'munich', 'vienna', 'zurich', 'san francisco', 'barcelona', 'milan',
  'seoul', 'hong kong', 'taipei', 'melbourne', 'montreal', 'stockholm',
  'copenhagen', 'brussels', 'lisbon', 'dublin', 'prague', 'warsaw',
  'budapest', 'athens', 'helsinki', 'oslo', 'vancouver', 'boston',
  'seattle', 'denver', 'miami', 'washington', 'atlanta', 'dallas',
  'houston', 'phoenix', 'san diego', 'philadelphia', 'portland',
  'las vegas', 'orlando', 'cape town', 'johannesburg', 'nairobi',
  'accra', 'casablanca', 'tunis', 'doha', 'riyadh', 'tel aviv',
  'kuala lumpur', 'hanoi', 'ho chi minh city', 'colombo', 'kathmandu',
  'nagpur', 'pune', 'ahmedabad', 'jaipur', 'lucknow', 'kanpur',
  'frankfurt', 'hamburg', 'cologne', 'dusseldorf', 'stuttgart',
]);

// Capitals get extra priority
const CAPITALS = new Set([
  'tokyo', 'delhi', 'beijing', 'cairo', 'mexico city', 'buenos aires',
  'moscow', 'paris', 'london', 'berlin', 'madrid', 'rome', 'amsterdam',
  'vienna', 'brussels', 'lisbon', 'dublin', 'prague', 'warsaw',
  'budapest', 'athens', 'helsinki', 'oslo', 'stockholm', 'copenhagen',
  'bangkok', 'jakarta', 'manila', 'seoul', 'taipei', 'singapore',
  'ottawa', 'canberra', 'wellington', 'brasilia', 'lima', 'bogota',
  'santiago', 'havana', 'nairobi', 'accra', 'tunis', 'doha', 'riyadh',
  'kathmandu', 'colombo', 'dhaka', 'islamabad', 'kabul', 'hanoi',
  'kuala lumpur', 'washington',
]);

// ── Scoring ──────────────────────────────────────────────────────────
export const scoreSuggestion = (item: CitySuggestion, query: string): number => {
  const q = normalize(query);
  const name = normalize(item.name);
  let score = 0;

  // Exact match
  if (name === q) score += 100;
  // Starts with query (prefix match)
  else if (name.startsWith(q)) score += 70;
  // Contains query as a word boundary
  else if (name.includes(q)) score += 30;
  // Else it's a fuzzy/transliterated match — low score
  else score += 5;

  // Major city bonus
  if (MAJOR_CITIES.has(name)) score += 25;

  // Capital bonus
  if (CAPITALS.has(name)) score += 15;

  // Shorter names are usually the "real" city (Berlin vs Berlingen)
  if (name.length <= q.length + 3) score += 10;

  return score;
};

// ── Deduplication ────────────────────────────────────────────────────
// Deduplicate by normalized name + country, keep highest-scored
export const deduplicateAndRank = (
  items: CitySuggestion[],
  query: string,
  limit = 5,
): CitySuggestion[] => {
  // Score all items
  const scored = items.map(item => ({ item, score: scoreSuggestion(item, query) }));

  // Sort by score descending
  scored.sort((a, b) => b.score - a.score);

  // Deduplicate by normalized name + country
  const seen = new Set<string>();
  const results: CitySuggestion[] = [];

  for (const { item } of scored) {
    const key = `${normalize(item.name)}-${item.country.toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    results.push(item);
    if (results.length >= limit) break;
  }

  return results;
};
