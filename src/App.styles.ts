import React from 'react';
import { tokens } from './features/settings/theme/theme';

export const styles = {
  root: { minHeight: '100vh', fontFamily: 'Segoe UI, system-ui, -apple-system, sans-serif', position: 'relative' } as React.CSSProperties,
  content: { position: 'relative', zIndex: 1, minHeight: '100vh', transform: 'translateZ(0)' } as React.CSSProperties,
  container: { maxWidth: 600, margin: '0 auto', padding: '20px 16px 60px', display: 'flex', flexDirection: 'column', gap: tokens.space.lg } as React.CSSProperties,
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0' } as React.CSSProperties,
  brand: { display: 'flex', alignItems: 'center', gap: 10 } as React.CSSProperties,
  brandIcon: { fontSize: 26 } as React.CSSProperties,
  title: { fontSize: tokens.font.xl, fontWeight: 800, margin: 0, color: '#fff', textShadow: '0 1px 8px rgba(0,0,0,0.5)', letterSpacing: '-0.5px' } as React.CSSProperties,
  actions: { display: 'flex', gap: 8 } as React.CSSProperties,
  iconBtn: { background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: tokens.radius.md, width: 40, height: 40, fontSize: 17, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.15s' } as React.CSSProperties,
  skeleton: { borderRadius: tokens.radius.xl, background: 'rgba(255,255,255,0.08)', height: 200, animation: 'pulse 1.5s ease-in-out infinite' } as React.CSSProperties,
  empty: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, padding: '56px 24px', textAlign: 'center', background: 'rgba(0,0,0,0.28)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: tokens.radius.xl } as React.CSSProperties,
  globe: { fontSize: 64, animation: 'float 3s ease-in-out infinite', display: 'block', filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.3))' } as React.CSSProperties,
  emptyTitle: { color: '#fff', fontSize: tokens.font.lg, fontWeight: 600, margin: '0 0 6px', textShadow: '0 1px 6px rgba(0,0,0,0.4)' } as React.CSSProperties,
  emptyDesc: { color: 'rgba(255,255,255,0.55)', fontSize: tokens.font.md, margin: 0 } as React.CSSProperties,
  emptyHint: { color: 'rgba(255,255,255,0.4)', fontSize: tokens.font.sm, margin: 0 } as React.CSSProperties,
  footer: { fontSize: tokens.font.xs, color: 'rgba(255,255,255,0.35)', margin: 0, textAlign: 'center', paddingTop: tokens.space.sm } as React.CSSProperties,
};
