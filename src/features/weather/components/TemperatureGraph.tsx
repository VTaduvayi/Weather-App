import React, { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement, LineElement,
  Filler, Tooltip, Legend,
  type ChartOptions,
} from 'chart.js';
import { ForecastPoint } from '../types/weather';
import { formatHour, safeIcon } from '../utils/formatters';
import { useTheme } from '../../settings/context/ThemeContext';
import { styles } from './TemperatureGraph.styles';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

interface Props { forecast: ForecastPoint[] }

export const TemperatureGraph: React.FC<Props> = React.memo(({ forecast }) => {
  const { palette } = useTheme();
  const points = useMemo(() => forecast.slice(0, 8), [forecast]);
  if (points.length < 2) return null;

  const s = useMemo(() => styles(palette), [palette]);

  const { data, options } = useMemo(() => {
    const labels = points.map(p => formatHour(p.time));
    const temps = points.map(p => p.temp);

    const data = {
      labels,
      datasets: [{
        data: temps,
        borderColor: palette.accent,
        backgroundColor: `${palette.accent}30`,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: palette.accent,
        pointBorderColor: palette.surface,
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
      }],
    };

    const options: ChartOptions<'line'> = {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 600 },
      interaction: { intersect: false, mode: 'index' },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: palette.surface,
          titleColor: palette.text,
          bodyColor: palette.text,
          borderColor: palette.border,
          borderWidth: 1,
          padding: 10,
          displayColors: false,
          callbacks: {
            label: (ctx) => `${ctx.parsed.y}°C`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: palette.textMuted, font: { size: 10 } },
          border: { display: false },
        },
        y: {
          grid: { display: false },
          ticks: { color: palette.textMuted, font: { size: 10 }, callback: (v) => `${v}°` },
          border: { display: false },
        },
      },
    };

    return { data, options };
  }, [points, palette]);

  return (
    <div style={s.root} aria-label="24-hour temperature">
      <p style={s.heading}>24h Temperature</p>
      <div style={{ height: 180 }}>
        <Line data={data} options={options} />
      </div>
      <div style={s.icons}>
        {points.map((p, i) => (
          <img key={i} src={`https://openweathermap.org/img/wn/${safeIcon(p.icon)}.png`} alt={p.description} width={28} height={28} loading="lazy" style={s.icon} />
        ))}
      </div>
    </div>
  );
});
TemperatureGraph.displayName = 'TemperatureGraph';
