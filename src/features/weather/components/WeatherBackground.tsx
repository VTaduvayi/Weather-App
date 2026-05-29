import React, { useEffect, useRef } from 'react';
import { Scene } from '../types/weather';
import { getScene, GRADIENTS, makeParticles, drawFrame, Particles } from '../utils/weatherBackground';
import { canvasStyle } from './WeatherBackground.styles';

export { getScene };

interface Props { icon: string }

export const WeatherBackground: React.FC<Props> = React.memo(({ icon }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef(0);

  const sceneRef = useRef<Scene>(getScene(icon));
  const particlesRef = useRef<Particles>(makeParticles(sceneRef.current));
  const gradientRef = useRef(GRADIENTS[sceneRef.current]);

  // Update refs when icon changes (no effect restart)
  const newScene = getScene(icon);
  if (newScene !== sceneRef.current) {
    sceneRef.current = newScene;
    particlesRef.current = makeParticles(newScene);
    gradientRef.current = GRADIENTS[newScene];
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(document.body);

    let start = 0;
    const draw = (ts: number) => {
      if (!start) start = ts;
      drawFrame(ctx, canvas.width, canvas.height, ts - start, sceneRef.current, particlesRef.current, gradientRef.current);
      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(rafRef.current); ro.disconnect(); };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" style={canvasStyle} />;
});
WeatherBackground.displayName = 'WeatherBackground';
