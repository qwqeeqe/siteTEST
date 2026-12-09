import { useEffect, useRef, useState } from 'react';

interface KineticGridProps {
  className?: string;
}

export default function KineticGrid({ className = '' }: KineticGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const gridSize = 48;
    let dots: Map<string, { x: number; y: number; vx: number; vy: number }> = new Map();
    let width = 1;
    let height = 1;
    const mouse = { x: -9999, y: -9999 };
    let raf = 0;

    const init = () => {
      dots.clear();
      width = canvas.clientWidth || 1;
      height = canvas.clientHeight || 1;
      canvas.width = width;
      canvas.height = height;
      for (let x = -gridSize; x < width + gridSize * 2; x += gridSize) {
        for (let y = -gridSize; y < height + gridSize * 2; y += gridSize) {
          dots.set(`${x},${y}`, { x, y, vx: 0, vy: 0 });
        }
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const influence = (dot: { x: number; y: number }) => {
        const dx = dot.x - mouse.x;
        const dy = dot.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const radius = 280;
        if (dist > radius) return 0;
        return Math.pow(1 - dist / radius, 3.5);
      };

      // grid lines
      dots.forEach((dot, key) => {
        const [kx, ky] = key.split(',').map(Number);
        const right = dots.get(`${kx + gridSize},${ky}`);
        const down = dots.get(`${kx},${ky + gridSize}`);
        const f = influence(dot);
        if (right) {
          const f2 = (f + influence(right)) / 2;
          ctx.beginPath();
          ctx.moveTo(dot.x, dot.y);
          ctx.lineTo(right.x, right.y);
          ctx.lineWidth = 0.5 + f2 * 2;
          ctx.strokeStyle = `rgba(224, 224, 224, ${0.09 + (1 - 0.09) * f2})`;
          ctx.stroke();
        }
        if (down) {
          const f2 = (f + influence(down)) / 2;
          ctx.beginPath();
          ctx.moveTo(dot.x, dot.y);
          ctx.lineTo(down.x, down.y);
          ctx.lineWidth = 0.5 + f2 * 2;
          ctx.strokeStyle = `rgba(224, 224, 224, ${0.09 + (1 - 0.09) * f2})`;
          ctx.stroke();
        }
      });

      // dots
      dots.forEach((dot, key) => {
        const [kx, ky] = key.split(',').map(Number);
        const f = influence(dot);
        const targetX = kx;
        const targetY = ky;
        const vx = (targetX - dot.x) * 0.02;
        const vy = (targetY - dot.y) * 0.02;
        dot.vx = dot.vx * 0.7 + vx;
        dot.vy = dot.vy * 0.7 + vy;
        dot.x += dot.vx;
        dot.y += dot.vy;
        const size = 1 + f * 1.5;
        const r = Math.round(160 + (0 - 160) * f);
        const g = Math.round(160 + (112 - 160) * f);
        const b = Math.round(160 + (243 - 160) * f);
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, Math.max(0.5, size), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${0.09 + (1 - 0.09) * f})`;
        ctx.fill();
      });

      raf = requestAnimationFrame(render);
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    init();
    raf = requestAnimationFrame(render);
    setReady(true);

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseout', onLeave);
    const ro = new ResizeObserver(init);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseout', onLeave);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ opacity: ready ? 1 : 0, transition: 'opacity 0.4s ease' }}
    />
  );
}
