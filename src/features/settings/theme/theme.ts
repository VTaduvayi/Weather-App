import React from 'react';

export const tokens = {
  radius: { sm: 8, md: 12, lg: 16, xl: 20, pill: 999 },
  font: { xs: 10, sm: 12, md: 14, base: 15, lg: 18, xl: 22, '2xl': 28, '4xl': 72 },
  space: { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, '2xl': 24, '3xl': 28, '4xl': 40, '5xl': 48 },
  transition: { fast: '0.15s ease', base: '0.2s ease', slow: '0.4s ease-out' },
  blur: { sm: 'blur(8px)', md: 'blur(12px)', lg: 'blur(16px)' },
} as const;

export interface Palette {
  bg: string; surface: string; surfaceHover: string; border: string;
  text: string; textMuted: string; accent: string; accentHover: string;
  danger: string; dangerBg: string; chipBg: string;
}

export const lightPalette: Palette = {
  bg: '#f0f4f8', surface: 'rgba(255,255,255,0.75)', surfaceHover: 'rgba(255,255,255,0.82)',
  border: 'rgba(255,255,255,0.6)', text: '#0f172a', textMuted: '#334155',
  accent: '#2563eb', accentHover: '#1d4ed8', danger: '#dc2626',
  dangerBg: 'rgba(254,226,226,0.95)', chipBg: 'rgba(255,255,255,0.45)',
};

export const darkPalette: Palette = {
  bg: '#0f172a', surface: 'rgba(15,23,42,0.88)', surfaceHover: 'rgba(30,41,59,0.95)',
  border: 'rgba(51,65,85,0.9)', text: '#f1f5f9', textMuted: '#94a3b8',
  accent: '#60a5fa', accentHover: '#3b82f6', danger: '#fc8181',
  dangerBg: 'rgba(45,27,27,0.95)', chipBg: '#1e293b',
};

export const glassCard = (p: Palette): React.CSSProperties => ({
  background: p.surface,
  border: `1.5px solid ${p.border}`,
  borderRadius: tokens.radius.lg,
});

export const GLOBAL_CSS = `
*,*::before,*::after{box-sizing:border-box}
html,body,#root{margin:0;padding:0;min-height:100vh}
body{font-family:'Segoe UI',system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased}
button{font-family:inherit;cursor:pointer}
img{display:block}
::-webkit-scrollbar{width:6px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.2);border-radius:3px}

@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes dropDown{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:translateY(0)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.5}}
@keyframes sunRays{0%,100%{opacity:0.6;transform:scale(1)}50%{opacity:1;transform:scale(1.08)}}

/* Responsive */
@media(max-width:480px){
  h1{font-size:18px!important}
  h2{font-size:22px!important}
}
@media(max-width:380px){
  h1{font-size:16px!important}
}
`;
