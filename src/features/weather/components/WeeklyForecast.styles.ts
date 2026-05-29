import React from 'react';
import { tokens, glassCard, Palette } from '../../settings/theme/theme';

export const styles = (p: Palette) => ({
  root: { ...glassCard(p), padding: `${tokens.space.xl}px ${tokens.space.lg}px` } as React.CSSProperties,
  heading: {
    fontSize: tokens.font.xs, fontWeight: 700, textTransform: 'uppercase',
    letterSpacing: '0.8px', color: p.textMuted,
    margin: `0 0 ${tokens.space.md}px`, paddingBottom: tokens.space.sm,
    borderBottom: `1px solid ${p.border}`,
  } as React.CSSProperties,
  list: { display: 'flex', flexDirection: 'column' } as React.CSSProperties,
  row: {
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '11px 0',
    borderBottom: `1px solid ${p.border}40`,
  } as React.CSSProperties,
  day: { width: 42, fontSize: tokens.font.md, fontWeight: 500, color: p.textMuted, flexShrink: 0 } as React.CSSProperties,
  dayToday: { width: 42, fontSize: tokens.font.md, fontWeight: 700, color: p.accent, flexShrink: 0 } as React.CSSProperties,
  desc: { flex: 1, fontSize: tokens.font.sm, color: p.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } as React.CSSProperties,
  rain: { width: 44, fontSize: tokens.font.xs, color: p.accent, fontWeight: 600, textAlign: 'right', flexShrink: 0 } as React.CSSProperties,
  temps: { display: 'flex', alignItems: 'baseline', flexShrink: 0 } as React.CSSProperties,
  hi: { fontSize: tokens.font.base, fontWeight: 700, color: p.text } as React.CSSProperties,
  lo: { fontSize: tokens.font.sm, color: p.textMuted } as React.CSSProperties,
});
