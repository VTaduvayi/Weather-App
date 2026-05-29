import React from 'react';
import { tokens, glassCard, Palette } from '../../settings/theme/theme';

export const styles = (p: Palette, isLoading: boolean) => ({
  wrapper: { display: 'flex', flexDirection: 'column', gap: 6, width: '100%', position: 'relative', zIndex: 100 } as React.CSSProperties,
  label: { fontSize: tokens.font.md, fontWeight: 600, color: '#fff', margin: 0 } as React.CSSProperties,
  inputWrap: { position: 'relative', flex: 1 } as React.CSSProperties,
  input: {
    width: '100%', padding: '12px 36px 12px 14px', lineHeight: '1.4',
    background: p.surface,
    border: `1.5px solid ${p.border}`,
    borderRadius: tokens.radius.md,
    color: p.text, fontSize: tokens.font.base, fontFamily: 'inherit',
    outline: 'none', transition: 'opacity 0.2s ease', opacity: isLoading ? 0.6 : 1,
    boxSizing: 'border-box',
  } as React.CSSProperties,
  clearBtn: { position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: p.textMuted, fontSize: 20, lineHeight: 1, cursor: 'pointer', padding: '0 4px' } as React.CSSProperties,
  clearBtnShifted: { position: 'absolute', right: 32, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: p.textMuted, fontSize: 20, lineHeight: 1, cursor: 'pointer', padding: '0 4px' } as React.CSSProperties,
  searchBtn: { position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: '0 4px', color: p.textMuted, display: 'flex', alignItems: 'center' } as React.CSSProperties,
  dropdown: {
    ...glassCard(p), position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0,
    borderRadius: tokens.radius.md, borderColor: p.accent,
    listStyle: 'none', margin: 0, padding: '4px 0',
    boxShadow: '0 8px 24px rgba(0,0,0,0.18)', zIndex: 200,
  } as React.CSSProperties,
});

export const sugItemStyle = (p: Palette, active: boolean): React.CSSProperties => ({
  display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px',
  cursor: 'pointer', fontSize: tokens.font.md, color: p.text,
  background: active ? p.surfaceHover : 'transparent', transition: tokens.transition.fast,
});

export const sugPin: React.CSSProperties = { fontSize: 13 };

export const sugName: React.CSSProperties = { fontWeight: 600 };

export const sugMeta = (p: Palette): React.CSSProperties => ({
  fontSize: tokens.font.xs, color: p.textMuted, marginLeft: 'auto',
});
