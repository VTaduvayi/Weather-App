import React from 'react';
import { tokens, glassCard, Palette } from '../../settings/theme/theme';

export const styles = (p: Palette) => ({
  root: { ...glassCard(p), padding: `${tokens.space.xl}px ${tokens.space.lg}px ${tokens.space.md}px`, transition: 'opacity 0.3s ease' } as React.CSSProperties,
  heading: { fontSize: tokens.font.xs, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', color: p.textMuted, margin: `0 0 ${tokens.space.sm}px` } as React.CSSProperties,
  icons: { display: 'flex', justifyContent: 'space-between', padding: `${tokens.space.sm}px 26px 0` } as React.CSSProperties,
  icon: { opacity: 0.8 } as React.CSSProperties,
});
