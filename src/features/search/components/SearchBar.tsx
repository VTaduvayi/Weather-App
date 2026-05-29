import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { CitySuggestion } from '../../weather/types/weather';
import { fetchCitySuggestions } from '../../weather/api/weatherApi';
import { useDebounce } from '../hooks/useDebounce';
import { useTheme } from '../../settings/context/ThemeContext';
import { styles, sugItemStyle, sugPin, sugName, sugMeta } from './SearchBar.styles';

interface Props {
  onSearch: (city: string) => void;
  onSearchCoords: (lat: number, lon: number, displayName: string) => void;
  isLoading: boolean;
  apiKey: string;
}

export const SearchBar: React.FC<Props> = React.memo(({ onSearch, onSearchCoords, isLoading, apiKey }) => {
  const { palette } = useTheme();
  const [value, setValue] = useState('');
  const [suggestions, setSuggestions] = useState<CitySuggestion[]>([]);
  const [showSug, setShowSug] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const [searched, setSearched] = useState(false);
  const justSelected = useRef(false);

  const wrapRef = useRef<HTMLDivElement>(null);
  const debouncedValue = useDebounce(value, 150);
  const s = useMemo(() => styles(palette, isLoading), [palette, isLoading]);
  useEffect(() => {
    if (justSelected.current) { justSelected.current = false; return; }
    if (debouncedValue.length < 2) { setSuggestions([]); setShowSug(false); return; }
    let cancelled = false;
    fetchCitySuggestions(debouncedValue, apiKey)
      .then(res => { if (!cancelled) { setSuggestions(res); setShowSug(res.length > 0); setActiveIdx(-1); } })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [debouncedValue, apiKey]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setShowSug(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const selectSuggestion = useCallback((sg: CitySuggestion) => {
    justSelected.current = true;
    setValue(sg.name);
    setSuggestions([]);
    setShowSug(false);
    setActiveIdx(-1);
    setSearched(true);
    onSearchCoords(sg.lat, sg.lon, sg.name);
  }, [onSearchCoords]);

  const submit = useCallback(() => {
    const trimmed = value.trim();
    if (trimmed && !isLoading) { setShowSug(false); setSearched(true); onSearch(trimmed); }
  }, [value, isLoading, onSearch]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSug) { if (e.key === 'Enter') submit(); return; }
    switch (e.key) {
      case 'ArrowDown': e.preventDefault(); setActiveIdx(i => Math.min(i + 1, suggestions.length - 1)); break;
      case 'ArrowUp':   e.preventDefault(); setActiveIdx(i => Math.max(i - 1, -1)); break;
      case 'Enter':     e.preventDefault(); activeIdx >= 0 ? selectSuggestion(suggestions[activeIdx]) : submit(); break;
      case 'Escape':    setShowSug(false); setActiveIdx(-1); break;
    }
  };

  return (
    <div style={s.wrapper} ref={wrapRef}>
      <label style={s.label}>Search city</label>
      <div style={s.inputWrap}>
        <input
          type="text" placeholder="Type a city name..." value={value}
          onChange={e => { setValue(e.target.value); setSearched(false); if (e.target.value.length < 2) setShowSug(false); }}
          onKeyDown={handleKeyDown}
          onFocus={() => { if (suggestions.length > 0 && !justSelected.current) setShowSug(true); }}
          aria-label="City search" aria-autocomplete="list" aria-expanded={showSug}
          disabled={isLoading} autoComplete="off" style={s.input}
        />

        {value && !showSug && !searched && (
          <button onClick={submit} aria-label="Search" style={s.searchBtn}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>
            </svg>
          </button>
        )}
        {value && <button onClick={() => { setValue(''); setSuggestions([]); setShowSug(false); setSearched(false); }} aria-label="Clear search" style={(!showSug && !searched) ? s.clearBtnShifted : s.clearBtn}>×</button>}

        {showSug && (
          <ul role="listbox" aria-label="City suggestions" style={s.dropdown}>
            {suggestions.map((sg, i) => (
              <li key={`${sg.name}-${sg.country}-${i}`} role="option" aria-selected={i === activeIdx}
                onMouseDown={() => selectSuggestion(sg)} onMouseEnter={() => setActiveIdx(i)}
                style={sugItemStyle(palette, i === activeIdx)}>
                <span aria-hidden="true" style={sugPin}>📍</span>
                <span style={sugName}>{sg.name}</span>
                <span style={sugMeta(palette)}>
                  {sg.state ? `${sg.state}, ` : ''}{sg.country}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
});
SearchBar.displayName = 'SearchBar';
