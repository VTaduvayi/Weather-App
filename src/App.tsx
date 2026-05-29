import React, { useState, useCallback } from 'react';
import { useWeather } from './features/weather/hooks/useWeather';
import { useTheme } from './features/settings/context/ThemeContext';
import { SearchBar } from './features/search/components/SearchBar';
import { WeatherCard } from './features/weather/components/WeatherCard';
import { SearchHistory } from './features/search/components/SearchHistory';
import { ErrorMessage } from './features/weather/components/ErrorMessage';
import { ApiKeySetup } from './features/weather/components/ApiKeySetup';
import { WeatherBackground } from './features/weather/components/WeatherBackground';
import { TemperatureGraph } from './features/weather/components/TemperatureGraph';
import { WeeklyForecast } from './features/weather/components/WeeklyForecast';
import { loadApiKey, saveApiKey, clearApiKey } from './shared/utils/appStorage';
import { sanitiseApiKey, ValidationError } from './shared/utils/sanitise';
import { styles as s } from './App.styles';
import { useMediaQuery } from './shared/hooks/useMediaQuery';

const App: React.FC = () => {
  const { palette, isDark, toggle } = useTheme();
  const [apiKey, setApiKey] = useState<string>(loadApiKey);
  const mobile = useMediaQuery('(max-width: 480px)');

  const { currentWeather, forecast, daily, searchHistory, isLoading, error, canUndo,
          search, searchByCoords, removeHistory, undoRemove, clearError } = useWeather(apiKey);

  const handleApiKeySave = useCallback((key: string) => {
    try { const k = sanitiseApiKey(key); saveApiKey(k); setApiKey(k); }
    catch (e) { console.error((e as ValidationError).message); }
  }, []);

  const handleChangeKey = useCallback(() => {
    if (window.confirm('Change API key? You will be taken back to the setup screen.')) {
      clearApiKey(); setApiKey('');
    }
  }, []);

  if (!apiKey) return <ApiKeySetup onSave={handleApiKeySave} />;

  const hasWeather = !!currentWeather;

  return (
    <div style={{ ...s.root, color: palette.text }}>
      <WeatherBackground icon={currentWeather?.icon ?? (isDark ? '01n' : '01d')} />

      <div style={s.content}>
        <div style={mobile ? { ...s.container, padding: '16px 10px 40px' } : s.container}>
          <header style={s.header}>
            <div style={s.brand}>
              <span aria-hidden="true" style={s.brandIcon}>⛅</span>
              <h1 style={s.title}>Weather</h1>
            </div>
            <div style={s.actions}>
              {[
                { label: 'Toggle theme', emoji: isDark ? '☀️' : '🌙', action: toggle },
                { label: 'Change API key', emoji: '🔑', action: handleChangeKey },
              ].map(({ label, emoji, action }) => (
                <button key={label} onClick={action} aria-label={label} title={label} style={s.iconBtn}>{emoji}</button>
              ))}
            </div>
          </header>

          <SearchBar onSearch={search} onSearchCoords={searchByCoords} isLoading={isLoading} apiKey={apiKey} />

          {isLoading && !hasWeather && <div style={s.skeleton} aria-label="Loading\u2026" />}
          <ErrorMessage message={error} onDismiss={clearError} />

          {hasWeather && (
            <>
              <WeatherCard weather={currentWeather} />
              {forecast.length > 0 && <TemperatureGraph forecast={forecast} />}
              {daily.length > 0 && <WeeklyForecast daily={daily} />}
            </>
          )}

          {!isLoading && !hasWeather && !error && (
            <div style={s.empty}>
              <span aria-hidden="true" style={s.globe}>🌍</span>
              <div>
                <p style={s.emptyTitle}>Search for any city</p>
                <p style={s.emptyDesc}>Get live weather, 24h forecast &amp; 7-day outlook</p>
              </div>
              {searchHistory.length > 0 && <p style={s.emptyHint}>Or tap a recent search below ↓</p>}
            </div>
          )}

          <SearchHistory history={searchHistory} onSelect={search} onRemove={removeHistory} onUndo={undoRemove} canUndo={canUndo} />
          <p style={s.footer}>Powered by OpenWeatherMap</p>
        </div>
      </div>
    </div>
  );
};

export default App;
