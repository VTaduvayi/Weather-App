import React, { useState } from 'react';
import { sanitiseApiKey, ValidationError } from '../../../shared/utils/sanitise';
import { useTheme } from '../../settings/context/ThemeContext';
import { styles } from './ApiKeySetup.styles';
import { useMediaQuery } from '../../../shared/hooks/useMediaQuery';

interface Props { onSave: (key: string) => void }

export const ApiKeySetup: React.FC<Props> = ({ onSave }) => {
  const { palette } = useTheme();
  const mobile = useMediaQuery('(max-width: 480px)');
  const [raw, setRaw] = useState('');
  const [error, setError] = useState('');

  const s = styles(palette, !!error);

  const handleSave = () => {
    try { onSave(sanitiseApiKey(raw)); }
    catch (e) { setError((e as ValidationError).message); }
  };

  return (
    <div style={s.wrapper}>
      <div style={mobile ? { ...s.card, padding: '32px 20px' } : s.card}>
        <span style={s.icon} aria-hidden="true">🌤️</span>
        <h1 style={s.title}>Weather Forecast</h1>
        <p style={s.desc}>
          Enter your{' '}
          <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer" style={s.link}>
            OpenWeatherMap API key
          </a>{' '}
          to get started. It is stored locally in your browser only.
        </p>
        <input
          type="password" value={raw}
          onChange={e => { setRaw(e.target.value); setError(''); }}
          onKeyDown={e => e.key === 'Enter' && handleSave()}
          placeholder="Paste your 32-character API key"
          aria-label="OpenWeatherMap API key" autoFocus style={s.input}
        />
        {error && <p style={s.error}>{error}</p>}
        <button onClick={handleSave} style={s.button}>Get Started →</button>
        <p style={s.footer}>Free tier works perfectly. Sign up at openweathermap.org.</p>
      </div>
    </div>
  );
};
