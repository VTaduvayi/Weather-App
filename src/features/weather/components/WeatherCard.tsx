import React, { useMemo } from 'react';
import { WeatherData } from '../types/weather';
import { formatTime, formatDate, capitalize } from '../utils/formatters';
import { styles as s } from './WeatherCard.styles';
import { useMediaQuery } from '../../../shared/hooks/useMediaQuery';

interface Props { weather: WeatherData }

export const WeatherCard: React.FC<Props> = React.memo(({ weather }) => {
  const mobile = useMediaQuery('(max-width: 480px)');

  const statItems = useMemo(() => [
    { emoji: '💨', label: 'Wind', value: `${weather.windSpeed} km/h` },
    { emoji: '💧', label: 'Humidity', value: `${weather.humidity}%` },
    { emoji: '↓', label: 'Min', value: `${weather.minTemp}°` },
    { emoji: '↑', label: 'Max', value: `${weather.maxTemp}°` },
  ], [weather.windSpeed, weather.humidity, weather.minTemp, weather.maxTemp]);

  return (
  <div style={s.card}>
    <div style={s.header}>
      <div>
        <h2 style={s.city}>{weather.city}</h2>
        <span style={s.country}>{weather.country}</span>
      </div>
      <span style={s.date}>{formatDate(weather.fetchedAt, weather.timezone)}</span>
    </div>

    <div style={s.tempRow}>
      <div>
        <div style={mobile ? { ...s.temp, fontSize: 52 } : s.temp}>{weather.temperature}°</div>
        <div style={s.feelsLike}>Feels like {weather.feelsLike}°C</div>
      </div>
      <div style={s.iconWrap}>
        <div style={s.desc}>{capitalize(weather.description)}</div>
      </div>
    </div>

    <div style={mobile ? { ...s.statsRow, flexWrap: 'wrap' } : s.statsRow}>
      {statItems.map(({ emoji, label, value }) => (
        <div key={label} style={mobile ? { ...s.stat, flex: '1 1 40%' } : s.stat}>
          <div style={s.statEmoji}>{emoji}</div>
          <div style={s.statValue}>{value}</div>
          <div style={s.statLabel}>{label}</div>
        </div>
      ))}
    </div>

    <div style={s.footer}>
      <span>🌅 Sunrise {formatTime(weather.sunrise, weather.timezone)}</span>
      <span>🌇 Sunset {formatTime(weather.sunset, weather.timezone)}</span>
    </div>
  </div>
  );
});
WeatherCard.displayName = 'WeatherCard';
