const SCHEMA_VERSION = 2;
const VERSION_KEY = 'wf_schema_v';

const isSchemaValid = (): boolean => {
  try {
    return Number(localStorage.getItem(VERSION_KEY)) === SCHEMA_VERSION;
  } catch {
    return false;
  }
};

const stampSchema = (): void => {
  try { localStorage.setItem(VERSION_KEY, String(SCHEMA_VERSION)); } catch { /* noop */ }
};

const migrateIfNeeded = (keys: string[]): void => {
  if (!isSchemaValid()) {
    keys.forEach(k => { try { localStorage.removeItem(k); } catch { /* noop */ } });
    stampSchema();
  }
};

export const secureStorage = {
  init(managedKeys: string[]): void {
    migrateIfNeeded(managedKeys);
  },

  get<T>(key: string): T | null {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  },

  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Quota exceeded or private browsing — fail silently
    }
  },

  remove(key: string): void {
    try { localStorage.removeItem(key); } catch { /* noop */ }
  },
};
