import React, { useMemo } from 'react';
import { DailyForecast } from '../types/weather';
import { safeIcon, capitalize } from '../utils/formatters';
import { useTheme } from '../../settings/context/ThemeContext';
import { styles } from './WeeklyForecast.styles';

interface Props { daily: DailyForecast[] }

export const WeeklyForecast: React.FC<Props> = React.memo(({ daily }) => {
  const { palette } = useTheme();
  if (!daily.length) return null;

  const s = useMemo(() => styles(palette), [palette]);

  return (
    <div style={s.root} aria-label="7-day forecast">
      <p style={s.heading}>7-Day Forecast</p>

      <div style={s.list}>
        {daily.map((day, i) => (
          <div key={i} style={i < daily.length - 1 ? s.row : { ...s.row, borderBottom: 'none' }}>
            <span style={day.label === 'Today' ? s.dayToday : s.day}>{day.label}</span>

            <img
              src={`https://openweathermap.org/img/wn/${safeIcon(day.icon)}@2x.png`}
              alt={day.description}
              width={32} height={32}
              loading="lazy"
            />

            <span style={s.desc}>{capitalize(day.description)}</span>

            <span style={s.rain}>{day.pop > 0 ? `🌧 ${day.pop}%` : ''}</span>

            <span style={s.temps}>
              <span style={s.hi}>{day.maxTemp}°</span>
              <span style={s.lo}> / {day.minTemp}°</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
});
WeeklyForecast.displayName = 'WeeklyForecast';
