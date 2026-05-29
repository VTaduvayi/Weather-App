import React from 'react';
import { tokens } from '../../settings/theme/theme';
import { Palette } from '../../settings/theme/theme';

export const styles = (p: Palette) => ({
  wrapper: {
    display: 'grid', gridTemplateRows: '1fr',
  } as React.CSSProperties,
  wrapperHidden: {
    display: 'grid', gridTemplateRows: '0fr', overflow: 'hidden',
  } as React.CSSProperties,
  container: {
    display: 'flex', alignItems: 'center', gap: 10, overflow: 'hidden',
    background: p.dangerBg,
    border: `1.5px solid ${p.danger}`, color: p.danger, padding: '12px 16px',
    borderRadius: tokens.radius.md, fontSize: tokens.font.md, minHeight: 0,
  } as React.CSSProperties,
  containerHidden: {
    display: 'flex', alignItems: 'center', gap: 10, overflow: 'hidden',
    background: 'transparent',
    border: 'none', color: p.danger, padding: 0,
    borderRadius: tokens.radius.md, fontSize: tokens.font.md, minHeight: 0,
  } as React.CSSProperties,
  icon: { fontSize: 16, flexShrink: 0 } as React.CSSProperties,
  message: { flex: 1 } as React.CSSProperties,
  dismiss: {
    background: 'none', border: 'none', color: p.danger, fontSize: 20,
    lineHeight: 1, cursor: 'pointer', padding: '0 4px', opacity: 0.7,
  } as React.CSSProperties,
});
