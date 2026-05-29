import { describe, it, expect } from 'vitest';
import { sanitiseApiKey, sanitiseCity, ValidationError } from '../shared/utils/sanitise';
import { safeIcon } from '../features/weather/utils/formatters';

describe('sanitiseApiKey', () => {
  it('accepts a valid 32-char hex key', () => {
    const key = 'a'.repeat(32);
    expect(sanitiseApiKey(key)).toBe(key);
  });

  it('trims whitespace before validating', () => {
    const key = '  ' + 'b'.repeat(32) + '  ';
    expect(sanitiseApiKey(key)).toBe('b'.repeat(32));
  });

  it('lowercases the key', () => {
    const key = 'A'.repeat(32);
    expect(sanitiseApiKey(key)).toBe('a'.repeat(32));
  });

  it('throws ValidationError for empty string', () => {
    expect(() => sanitiseApiKey('')).toThrow(ValidationError);
  });

  it('throws ValidationError for wrong length', () => {
    expect(() => sanitiseApiKey('abc123')).toThrow(ValidationError);
  });

  it('throws ValidationError for non-hex characters', () => {
    expect(() => sanitiseApiKey('z'.repeat(32))).toThrow(ValidationError);
  });
});

describe('sanitiseCity', () => {
  it('trims and collapses whitespace', () => {
    expect(sanitiseCity('  New   York  ')).toBe('New York');
  });

  it('accepts letters, hyphens, apostrophes', () => {
    expect(sanitiseCity("Coeur d'Alene")).toBe("Coeur d'Alene");
    expect(sanitiseCity('Stratford-upon-Avon')).toBe('Stratford-upon-Avon');
  });

  it('accepts unicode city names', () => {
    expect(sanitiseCity('München')).toBe('München');
  });

  it('throws for empty input', () => {
    expect(() => sanitiseCity('')).toThrow(ValidationError);
  });

  it('throws for city name exceeding max length', () => {
    expect(() => sanitiseCity('A'.repeat(101))).toThrow(ValidationError);
  });

  it('throws for input with script injection characters', () => {
    expect(() => sanitiseCity('<script>alert(1)</script>')).toThrow(ValidationError);
  });

  it('throws for numeric-only input', () => {
    expect(() => sanitiseCity('12345')).toThrow(ValidationError);
  });
});

describe('safeIcon', () => {
  it('passes through valid icon codes', () => {
    expect(safeIcon('01d')).toBe('01d');
    expect(safeIcon('10n')).toBe('10n');
    expect(safeIcon('13d')).toBe('13d');
  });

  it('returns default for invalid codes', () => {
    expect(safeIcon('../../etc/passwd')).toBe('01d');
    expect(safeIcon('')).toBe('01d');
    expect(safeIcon('abc')).toBe('01d');
  });
});
