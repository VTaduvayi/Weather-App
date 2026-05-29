import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { Palette, lightPalette, darkPalette, GLOBAL_CSS } from '../theme/theme';

interface ThemeContextValue {
  palette: Palette;
  isDark: boolean;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const injectGlobalStyles = () => {
  if (document.getElementById('wf-global')) return;
  const style = document.createElement('style');
  style.id = 'wf-global';
  style.textContent = GLOBAL_CSS;
  document.head.appendChild(style);
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDark, setIsDark] = useState(
    () => window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  useEffect(injectGlobalStyles, []);

  const toggle = useCallback(() => setIsDark(d => !d), []);
  const palette = isDark ? darkPalette : lightPalette;

  const value = useMemo(() => ({ palette, isDark, toggle }), [palette, isDark, toggle]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): ThemeContextValue => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};
