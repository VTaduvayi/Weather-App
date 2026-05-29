export interface WeatherData {
  city: string; country: string;
  temperature: number; feelsLike: number;
  description: string; icon: string;
  humidity: number; windSpeed: number;
  minTemp: number; maxTemp: number;
  sunrise: number; sunset: number; timezone: number;
  fetchedAt: number;
}

export interface ForecastPoint {
  time: number; temp: number; icon: string; description: string;
}

export interface DailyForecast {
  date: number;
  label: string;
  minTemp: number;
  maxTemp: number;
  icon: string;
  icons: string[];
  description: string;
  pop: number;
}

export interface HistoryEntry {
  id: string; city: string; country: string; searchedAt: number;
}

export interface WeatherState {
  currentWeather: WeatherData | null;
  forecast: ForecastPoint[];
  daily: DailyForecast[];
  searchHistory: HistoryEntry[];
  isLoading: boolean;
  error: string | null;
  removedEntries: HistoryEntry[];
}

export interface CitySuggestion {
  name: string; country: string; state?: string; lat: number; lon: number;
}

export type Scene =
  | 'clear-day' | 'clear-night'
  | 'clouds-day' | 'clouds-night'
  | 'rain-day'  | 'rain-night'
  | 'thunder'   | 'snow' | 'fog';
