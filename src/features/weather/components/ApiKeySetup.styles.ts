import React from 'react';
import { tokens } from '../../settings/theme/theme';
import { Palette } from '../../settings/theme/theme';

export const styles = (p: Palette, hasError: boolean) => ({
  wrapper: {
    minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 24, background: p.bg, fontFamily: 'Segoe UI, system-ui, sans-serif',
  } as React.CSSProperties,
  card: {
    background: p.surface, border: `1.5px solid ${p.border}`, borderRadius: tokens.radius.xl,
    padding: '48px 40px', maxWidth: 440, width: '100%', textAlign: 'center',
    boxShadow: '0 24px 64px rgba(0,0,0,0.1)', animation: 'slideUp 0.4s ease-out',
  } as React.CSSProperties,
  icon: { fontSize: 56, marginBottom: 12, display: 'block' } as React.CSSProperties,
  title: { fontSize: tokens.font['2xl'], fontWeight: 700, margin: '0 0 12px', color: p.text } as React.CSSProperties,
  desc: { color: p.textMuted, fontSize: tokens.font.md, lineHeight: 1.6, margin: '0 0 24px' } as React.CSSProperties,
  link: { color: p.accent } as React.CSSProperties,
  input: {
    width: '100%', padding: '13px 16px', background: p.bg,
    border: `1.5px solid ${hasError ? p.danger : p.border}`, borderRadius: tokens.radius.md,
    color: p.text, fontSize: tokens.font.sm, fontFamily: 'Courier New, monospace',
    outline: 'none', boxSizing: 'border-box', marginBottom: 8, transition: tokens.transition.base,
  } as React.CSSProperties,
  error: { color: p.danger, fontSize: tokens.font.sm, margin: '0 0 8px' } as React.CSSProperties,
  button: {
    width: '100%', padding: 13, background: p.accent, color: '#fff', border: 'none',
    borderRadius: tokens.radius.md, fontSize: tokens.font.base, fontWeight: 600,
    fontFamily: 'inherit', cursor: 'pointer', marginTop: 8, marginBottom: 16,
  } as React.CSSProperties,
  footer: { fontSize: tokens.font.xs, color: p.textMuted, margin: 0 } as React.CSSProperties,
});
