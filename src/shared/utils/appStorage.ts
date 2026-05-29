import { HistoryEntry } from '../../features/weather/types/weather';
import { secureStorage } from './storage';

const KEYS = { apiKey: 'wf_api_key', history: 'wf_history' };
const MAX_HISTORY = 10;

secureStorage.init(Object.values(KEYS));

export const loadApiKey = (): string => secureStorage.get<string>(KEYS.apiKey) ?? '';

export const saveApiKey = (key: string): void => secureStorage.set(KEYS.apiKey, key);

export const clearApiKey = (): void => secureStorage.remove(KEYS.apiKey);

export const loadHistory = (): HistoryEntry[] => secureStorage.get<HistoryEntry[]>(KEYS.history) ?? [];

const persistHistory = (history: HistoryEntry[]): void => secureStorage.set(KEYS.history, history);

export const addToHistory = (current: HistoryEntry[], city: string, country: string): HistoryEntry[] => {
  const id = `${city.toLowerCase()}-${country.toLowerCase()}`;
  const filtered = current.filter(e => e.id !== id);
  const entry: HistoryEntry = { id, city, country, searchedAt: Date.now() };
  const updated = [entry, ...filtered].slice(0, MAX_HISTORY);
  persistHistory(updated);
  return updated;
};

export const removeFromHistory = (current: HistoryEntry[], id: string): HistoryEntry[] => {
  const updated = current.filter(e => e.id !== id);
  persistHistory(updated);
  return updated;
};
