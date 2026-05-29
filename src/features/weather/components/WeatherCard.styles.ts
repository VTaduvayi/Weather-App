import React from 'react';
import { tokens } from '../../settings/theme/theme';

export const styles = {
  card: {
    background: 'rgba(0,0,0,0.32)',
    border: '1.5px solid rgba(255,255,255,0.18)', borderRadius: tokens.radius.xl,
    padding: tokens.space['2xl'], color: '#fff', transition: 'opacity 0.3s ease',
  } as React.CSSProperties,
  header: { display: 'flex', justifyContent: 'space-between', marginBottom: tokens.space.lg } as React.CSSProperties,
  city: { fontSize: tokens.font['2xl'], fontWeight: 800, margin: '0 0 4px' } as React.CSSProperties,
  country: { fontSize: tokens.font.sm, background: 'rgba(255,255,255,0.18)', padding: '2px 10px', borderRadius: tokens.radius.pill, fontWeight: 600 } as React.CSSProperties,
  date: { fontSize: tokens.font.xs, opacity: 0.7 } as React.CSSProperties,
  tempRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: tokens.space.lg } as React.CSSProperties,
  temp: { fontSize: 72, fontWeight: 200, lineHeight: 1 } as React.CSSProperties,
  feelsLike: { fontSize: tokens.font.sm, opacity: 0.75, marginTop: 4 } as React.CSSProperties,
  iconWrap: { textAlign: 'center' } as React.CSSProperties,
  desc: { fontSize: tokens.font.md, fontWeight: 600 } as React.CSSProperties,
  statsRow: { display: 'flex', gap: tokens.space.sm, marginBottom: tokens.space.lg } as React.CSSProperties,
  stat: {
    flex: 1, textAlign: 'center', background: 'rgba(0,0,0,0.35)',
    border: '1px solid rgba(255,255,255,0.12)', borderRadius: tokens.radius.md, padding: '10px 6px',
  } as React.CSSProperties,
  statValue: { fontSize: 16, fontWeight: 700 } as React.CSSProperties,
  statLabel: { fontSize: 10, textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' } as React.CSSProperties,
  statEmoji: { fontSize: 18 } as React.CSSProperties,
  footer: {
    display: 'flex', gap: tokens.space['2xl'], paddingTop: tokens.space.lg,
    borderTop: '1px solid rgba(255,255,255,0.12)', fontSize: tokens.font.sm, opacity: 0.75,
  } as React.CSSProperties,
};
