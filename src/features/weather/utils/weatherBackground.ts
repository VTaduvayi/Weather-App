import { Scene } from '../types/weather';

// ── Scene mapping ────────────────────────────────────────────────────

export const getScene = (icon: string): Scene => {
  const code = icon.slice(0, 2);
  const night = icon.endsWith('n');
  const map: Record<string, Scene> = {
    '01': night ? 'clear-night' : 'clear-day',
    '02': night ? 'clouds-night' : 'clouds-day',
    '03': night ? 'clouds-night' : 'clouds-day',
    '04': night ? 'clouds-night' : 'clouds-day',
    '09': night ? 'rain-night' : 'rain-day',
    '10': night ? 'rain-night' : 'rain-day',
    '11': 'thunder', '13': 'snow', '50': 'fog',
  };
  return map[code] ?? (night ? 'clear-night' : 'clear-day');
};

export const GRADIENTS: Record<Scene, [string, string, string]> = {
  'clear-night':  ['#0a0e2e', '#1a1040', '#2d1b69'],
  'clear-day':    ['#1e90ff', '#87ceeb', '#b0e0e6'],
  'clouds-day':   ['#4a6fa5', '#8aabd4', '#b8cce4'],
  'clouds-night': ['#1a1a2e', '#2d3561', '#3d4a7a'],
  'rain-day':     ['#2c3e6e', '#4a5568', '#718096'],
  'rain-night':   ['#0d1117', '#1a2035', '#2d3748'],
  'thunder':      ['#0d0d0d', '#1a1a2e', '#2d2d44'],
  'snow':         ['#b0c4de', '#d0e8f5', '#e8f4fd'],
  'fog':          ['#8a9bb0', '#b0bec5', '#cfd8dc'],
};

// ── Particle types & factories ───────────────────────────────────────

type Pt = { x: number; y: number };
export interface Star extends Pt { r: number; phase: number; speed: number }
export interface Drop extends Pt { len: number; speed: number; opacity: number }
export interface Flake extends Pt { r: number; drift: number; speed: number; phase: number }
export interface Cloud extends Pt { w: number; h: number; speed: number; opacity: number; dark: boolean }

const r = (a: number, b: number) => a + Math.random() * (b - a);
const make = <T,>(n: number, fn: () => T): T[] => Array.from({ length: n }, fn);

const CLOUD_SCENES = new Set<Scene>(['clouds-day', 'clouds-night', 'rain-day', 'rain-night', 'thunder', 'snow']);

export const makeParticles = (scene: Scene) => ({
  stars:  scene.includes('night') ? make<Star>(scene === 'clear-night' ? 100 : 30,
    () => ({ x: r(0, 1), y: r(0, 0.6), r: r(0.5, 2.5), phase: r(0, Math.PI * 2), speed: r(0.3, 1) })) : [],
  clouds: CLOUD_SCENES.has(scene) ? make<Cloud>(5,
    () => ({ x: r(-0.3, 1.1), y: r(0.02, 0.35), w: r(0.15, 0.3), h: r(0.06, 0.1), speed: r(0.0002, 0.0003), opacity: r(0.5, 0.8), dark: scene.includes('night') || scene === 'thunder' })) : [],
  drops:  scene.includes('rain') || scene === 'thunder' ? make<Drop>(scene === 'thunder' ? 120 : 80,
    () => ({ x: r(0, 1), y: r(-0.2, 1), len: r(15, 28), speed: r(0.008, 0.014), opacity: r(0.4, 0.8) })) : [],
  flakes: scene === 'snow' ? make<Flake>(60,
    () => ({ x: r(0, 1), y: r(-0.1, 1), r: r(2, 4.5), drift: r(-0.0008, 0.0008), speed: r(0.001, 0.003), phase: r(0, Math.PI * 2) })) : [],
});

export type Particles = ReturnType<typeof makeParticles>;

// ── Drawing helpers ──────────────────────────────────────────────────

const circle = (ctx: CanvasRenderingContext2D, x: number, y: number, radius: number) => {
  ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill();
};

export const drawCloud = (ctx: CanvasRenderingContext2D, c: Cloud, W: number, H: number) => {
  const x = c.x * W, y = c.y * H, w = c.w * W, h = c.h * H;
  ctx.globalAlpha = c.opacity;
  ctx.fillStyle = c.dark ? 'rgba(80,100,130,0.75)' : 'rgba(255,255,255,0.8)';
  ctx.beginPath();
  ctx.ellipse(x + w * 0.5, y + h, w * 0.5, h * 0.55, 0, 0, Math.PI * 2);
  ctx.ellipse(x + w * 0.25, y + h * 0.7, w * 0.3, h * 0.5, 0, 0, Math.PI * 2);
  ctx.ellipse(x + w * 0.75, y + h * 0.75, w * 0.28, h * 0.45, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
};

export const drawCelestial = (ctx: CanvasRenderingContext2D, W: number, t: number, night: boolean) => {
  const cx = W * 0.82, cy = 65 + (night ? Math.sin(t * 0.0005) * 6 : 0);
  ctx.save();

  if (night) {
    const rad = 28;
    ctx.shadowColor = 'rgba(200,220,255,0.4)'; ctx.shadowBlur = 20;
    const mg = ctx.createRadialGradient(cx - 6, cy - 6, 2, cx, cy, rad);
    mg.addColorStop(0, '#f5f5dc'); mg.addColorStop(0.7, '#e8e4c9'); mg.addColorStop(1, '#d4cfa8');
    ctx.fillStyle = mg;
    circle(ctx, cx, cy, rad);
    // Clip to moon shape for crescent shadow
    ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.clip();
    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(20,20,50,0.75)';
    circle(ctx, cx + 12, cy - 4, rad - 3);
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    [[cx - 10, cy - 6, 4], [cx - 5, cy + 8, 3], [cx - 14, cy + 4, 2.5]].forEach(([x, y, r]) => circle(ctx, x, y, r));
  } else {
    const rad = 32, rayCount = 12, rayLen = 14 + Math.sin(t * 0.002) * 4;
    ctx.shadowColor = 'rgba(255,200,0,0.6)'; ctx.shadowBlur = 40 + Math.sin(t * 0.001) * 10;
    ctx.strokeStyle = 'rgba(255,220,50,0.5)'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    for (let i = 0; i < rayCount; i++) {
      const a = (i / rayCount) * Math.PI * 2 + t * 0.0003;
      const cos = Math.cos(a), sin = Math.sin(a);
      ctx.beginPath(); ctx.moveTo(cx + cos * (rad + 4), cy + sin * (rad + 4));
      ctx.lineTo(cx + cos * (rad + 4 + rayLen), cy + sin * (rad + 4 + rayLen)); ctx.stroke();
    }
    const sg = ctx.createRadialGradient(cx - 8, cy - 8, 4, cx, cy, rad);
    sg.addColorStop(0, '#fff8b0'); sg.addColorStop(0.5, '#ffd54f'); sg.addColorStop(1, '#ffb300');
    ctx.fillStyle = sg;
    circle(ctx, cx, cy, rad);
  }

  ctx.restore();
};

// ── Main draw frame ──────────────────────────────────────────────────

export const drawFrame = (
  ctx: CanvasRenderingContext2D, W: number, H: number, t: number,
  scene: Scene, particles: Particles, gradient: [string, string, string],
) => {
  const { stars, clouds, drops, flakes } = particles;
  const [top, mid, bot] = gradient;

  // Background
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, top); grad.addColorStop(0.5, mid); grad.addColorStop(1, bot);
  ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);

  // Stars
  for (const s of stars) {
    ctx.fillStyle = `rgba(255,255,255,${0.3 + 0.7 * (0.5 + 0.5 * Math.sin(s.phase + t * s.speed * 0.001))})`;
    circle(ctx, s.x * W, s.y * H, s.r);
  }

  // Sun / Moon
  if (scene.includes('clear') || scene.includes('clouds')) drawCelestial(ctx, W, t, scene.includes('night'));

  // Clouds
  for (const c of clouds) { c.x += c.speed; if (c.x > 1.4) c.x = -0.4; drawCloud(ctx, c, W, H); }

  // Rain
  for (const d of drops) {
    d.y += d.speed; if (d.y > 1.1) { d.y = -0.05; d.x = Math.random(); }
    ctx.strokeStyle = `rgba(174,214,241,${d.opacity})`; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(d.x * W, d.y * H); ctx.lineTo(d.x * W - 2, d.y * H + d.len); ctx.stroke();
  }

  // Snow
  for (const f of flakes) {
    f.y += f.speed; f.x += f.drift + 0.0004 * Math.sin(f.phase + t * 0.001);
    if (f.y > 1.05) { f.y = -0.05; f.x = Math.random(); }
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    circle(ctx, f.x * W, f.y * H, f.r);
  }

  // Fog
  if (scene === 'fog') {
    for (let i = 0; i < 3; i++) {
      const yFrac = 0.25 + i * 0.22, drift = 0.04 * Math.sin(t * 0.0002 + i);
      const g = ctx.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0, 'transparent'); g.addColorStop(0.5, 'rgba(190,205,215,0.3)'); g.addColorStop(1, 'transparent');
      ctx.fillStyle = g; ctx.beginPath();
      ctx.ellipse(W * (0.5 + drift), yFrac * H, W * 0.7, 30, 0, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Lightning
  if (scene === 'thunder' && (t % 5000) / 5000 > 0.88 && (t % 5000) / 5000 < 0.92) {
    ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(0, 0, W, H);
  }
};
