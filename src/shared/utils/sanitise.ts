export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

export const sanitiseApiKey = (raw: string): string => {
  const key = raw.trim().toLowerCase();
  if (!key) throw new ValidationError('API key cannot be empty.');
  if (!/^[a-f0-9]{32}$/.test(key)) {
    throw new ValidationError('API key must be 32 hexadecimal characters. Check your OpenWeatherMap dashboard.');
  }
  return key;
};

export const sanitiseCity = (raw: string): string => {
  const city = raw.trim().replace(/\s+/g, ' ');
  if (!city) throw new ValidationError('City name cannot be empty.');
  if (city.length > 100) throw new ValidationError('City name too long (max 100 characters).');
  if (!/^[\p{L}\s\-'.,()]+$/u.test(city)) throw new ValidationError('City name contains invalid characters.');
  return city;
};
