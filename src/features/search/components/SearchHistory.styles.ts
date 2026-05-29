import React from 'react';
import { tokens, Palette } from '../../settings/theme/theme';

export const styles = (p: Palette) => ({
  section: { background: p.surface, border: `1.5px solid ${p.border}`, borderRadius: tokens.radius.lg, padding: tokens.space.xl } as React.CSSProperties,
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: tokens.space.lg } as React.CSSProperties,
  title: { fontSize: tokens.font.xs, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.6px', color: p.textMuted, margin: 0 } as React.CSSProperties,
  undoBtn: { background: 'none', border: `1.5px solid ${p.accent}`, color: p.accent, padding: '4px 12px', borderRadius: tokens.radius.sm, fontSize: tokens.font.xs, fontWeight: 600, cursor: 'pointer', transition: 'opacity 0.15s ease' } as React.CSSProperties,
  empty: { color: p.textMuted, fontSize: tokens.font.md, margin: 0, textAlign: 'center' } as React.CSSProperties,
  list: { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6 } as React.CSSProperties,
  item: { display: 'flex', alignItems: 'center', gap: 6, borderRadius: tokens.radius.md, transition: 'opacity 0.15s ease' } as React.CSSProperties,
  selectBtn: { flex: 1, display: 'flex', alignItems: 'center', gap: 8, background: 'none', border: 'none', color: p.text, cursor: 'pointer', padding: '9px 10px', borderRadius: tokens.radius.md, textAlign: 'left', fontFamily: 'inherit', fontSize: tokens.font.md, minWidth: 0 } as React.CSSProperties,
  city: { fontWeight: 600, color: p.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } as React.CSSProperties,
  chip: { fontSize: 11, background: p.chipBg, color: p.textMuted, padding: '1px 6px', borderRadius: 6, flexShrink: 0 } as React.CSSProperties,
  time: { marginLeft: 'auto', fontSize: 11, color: p.textMuted, flexShrink: 0 } as React.CSSProperties,
  removeBtn: { background: 'none', border: 'none', color: p.textMuted, fontSize: 20, lineHeight: 1, cursor: 'pointer', padding: '6px 8px', borderRadius: tokens.radius.sm, flexShrink: 0 } as React.CSSProperties,
  pin: { fontSize: tokens.font.md, flexShrink: 0 } as React.CSSProperties,
});
