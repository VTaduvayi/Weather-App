import { useCallback, useMemo, useReducer, useRef } from 'react';
import { WeatherData, WeatherState, HistoryEntry, ForecastPoint, DailyForecast } from '../types/weather';
import { fetchWeatherByCity, fetchWeatherByCoords, fetchForecasts, fetchForecastsByCoords } from '../api/weatherApi';
import { loadHistory, addToHistory, removeFromHistory } from '../../../shared/utils/appStorage';
import { sanitiseCity, ValidationError } from '../../../shared/utils/sanitise';

type Action =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; weather: WeatherData; forecast: ForecastPoint[]; daily: DailyForecast[] }
  | { type: 'FETCH_ERROR'; message: string }
  | { type: 'SET_HISTORY'; history: HistoryEntry[] }
  | { type: 'REMOVE_HISTORY'; updated: HistoryEntry[]; removed: HistoryEntry }
  | { type: 'UNDO_REMOVE' }
  | { type: 'CLEAR_ERROR' };

const init = (): WeatherState => ({
  currentWeather: null, forecast: [], daily: [],
  searchHistory: loadHistory(), isLoading: false, error: null, removedEntries: [],
});

function reducer(state: WeatherState, action: Action): WeatherState {
  switch (action.type) {
    case 'FETCH_START':   return { ...state, isLoading: true, error: null };
    case 'FETCH_SUCCESS': return { ...state, isLoading: false, currentWeather: action.weather, forecast: action.forecast, daily: action.daily };
    case 'FETCH_ERROR':   return { ...state, isLoading: false, error: action.message };
    case 'SET_HISTORY':   return { ...state, searchHistory: action.history };
    case 'REMOVE_HISTORY': return { ...state, searchHistory: action.updated, removedEntries: [action.removed, ...state.removedEntries] };
    case 'UNDO_REMOVE': {
      if (!state.removedEntries.length) return state;
      const [restored, ...rest] = state.removedEntries;
      const history = [restored, ...state.searchHistory].sort((a, b) => b.searchedAt - a.searchedAt).slice(0, 10);
      return { ...state, searchHistory: history, removedEntries: rest };
    }
    case 'CLEAR_ERROR': return { ...state, error: null };
  }
}

export const useWeather = (apiKey: string) => {
  const [state, dispatch] = useReducer(reducer, undefined, init);
  const stateRef = useRef(state);
  stateRef.current = state;

  const search = useCallback(async (rawCity: string) => {
    let city: string;
    try { city = sanitiseCity(rawCity); }
    catch (e) { dispatch({ type: 'FETCH_ERROR', message: (e as ValidationError).message }); return; }

    dispatch({ type: 'FETCH_START' });

    try {
      const [weather, { forecast, daily }] = await Promise.all([
        fetchWeatherByCity(city, apiKey),
        fetchForecasts(city, apiKey),
      ]);
      dispatch({ type: 'FETCH_SUCCESS', weather, forecast, daily });
      const updated = addToHistory(stateRef.current.searchHistory, weather.city, weather.country);
      dispatch({ type: 'SET_HISTORY', history: updated });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unexpected error.';
      dispatch({ type: 'FETCH_ERROR', message: msg });
    }
  }, [apiKey]);

  const searchByCoords = useCallback(async (lat: number, lon: number, displayName?: string) => {
    dispatch({ type: 'FETCH_START' });
    try {
      const [weather, { forecast, daily }] = await Promise.all([
        fetchWeatherByCoords(lat, lon, apiKey),
        fetchForecastsByCoords(lat, lon, apiKey),
      ]);
      if (displayName) weather.city = displayName;
      dispatch({ type: 'FETCH_SUCCESS', weather, forecast, daily });
      const updated = addToHistory(stateRef.current.searchHistory, weather.city, weather.country);
      dispatch({ type: 'SET_HISTORY', history: updated });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unexpected error.';
      dispatch({ type: 'FETCH_ERROR', message: msg });
    }
  }, [apiKey]);

  const removeHistory = useCallback((id: string) => {
    const removed = stateRef.current.searchHistory.find(h => h.id === id);
    if (!removed) return;
    dispatch({ type: 'REMOVE_HISTORY', updated: removeFromHistory(stateRef.current.searchHistory, id), removed });
  }, []);

  const undoRemove = useCallback(() => dispatch({ type: 'UNDO_REMOVE' }), []);
  const clearError = useCallback(() => dispatch({ type: 'CLEAR_ERROR' }), []);

  return useMemo(() => ({
    ...state, canUndo: state.removedEntries.length > 0, search, searchByCoords, removeHistory, undoRemove, clearError,
  }), [state, search, searchByCoords, removeHistory, undoRemove, clearError]);
};
