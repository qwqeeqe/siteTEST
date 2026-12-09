import { useEffect, useRef, useState, type JSX, type ReactNode } from 'react';

const SCRAMBLE_CHARS = '!<>-_\\/[]{}—=+*^?#________';

function Typewriter({
  text,
  speed = 96,
  scrambleLetters = 10,
  className = '',
  as = 'span',
}: {
  text: string;
  speed?: number;
  scrambleLetters?: number;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}) {
  const Tag = as as 'span';
  const [progress, setProgress] = useState(0);
  const [output, setOutput] = useState('');
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true);
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const step = 1 / (speed / 100) / (text.length + scrambleLetters) * 1000;
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 1) {
          clearInterval(interval);
          return 1;
        }
        return p + step / 300;
      });
    }, 16);
    return () => clearInterval(interval);
  }, [started, speed, text.length, scrambleLetters]);

  useEffect(() => {
    if (progress >= 1) {
      setOutput(text);
      return;
    }
    let out = '';
    for (let i = 0; i < text.length; i++) {
      const target = i / text.length;
      if (progress >= target + 0.05) out += text[i];
      else if (progress > target - 0.05 && text[i] !== ' ')
        out += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
      else out += text[i] === ' ' ? ' ' : ' ';
    }
    setOutput(out);
  }, [progress, text]);

  return (
    <Tag ref={ref} className={className}>
      {output}
    </Tag>
  );
}

function ParticleField({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const SPACING = 48;
    const nodes = new Map<string, { x: number; y: number; vx: number; vy: number }>();
    let width = 1;
    let height = 1;
    const pointer = { x: -9999, y: -9999 };
    let raf = 0;

    const init = () => {
      nodes.clear();
      width = canvas.clientWidth || 1;
      height = canvas.clientHeight || 1;
      canvas.width = width;
      canvas.height = height;
      for (let x = -SPACING; x < width + SPACING * 2; x += SPACING)
        for (let y = -SPACING; y < height + SPACING * 2; y += SPACING)
          nodes.set(`${x},${y}`, { x, y, vx: 0, vy: 0 });
    };

    const influence = (n: { x: number; y: number }) => {
      const dx = n.x - pointer.x;
      const dy = n.y - pointer.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const radius = 280;
      if (dist > radius) return 0;
      return Math.pow(1 - dist / radius, 3.5);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      nodes.forEach((n, key) => {
        const [gx, gy] = key.split(',').map(Number);
        const right = nodes.get(`${gx + SPACING},${gy}`);
        const down = nodes.get(`${gx},${gy + SPACING}`);
        const t = influence(n);
        if (right) {
          const w = (t + influence(right)) / 2;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(right.x, right.y);
          ctx.lineWidth = 0.5 + w * 2;
          ctx.strokeStyle = `rgba(224, 224, 224, ${0.09 + (1 - 0.09) * w})`;
          ctx.stroke();
        }
        if (down) {
          const w = (t + influence(down)) / 2;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(down.x, down.y);
          ctx.lineWidth = 0.5 + w * 2;
          ctx.strokeStyle = `rgba(224, 224, 224, ${0.09 + (1 - 0.09) * w})`;
          ctx.stroke();
        }
      });
      nodes.forEach((n, key) => {
        const t = influence(n);
        const [gx, gy] = key.split(',').map(Number);
        const ax = (gx - n.x) * 0.02;
        const ay = (gy - n.y) * 0.02;
        n.vx = n.vx * 0.7 + ax;
        n.vy = n.vy * 0.7 + ay;
        n.x += n.vx;
        n.y += n.vy;
        const r = Math.max(0.5, 1 + t * 1.5);
        const red = Math.round(160 - 160 * t);
        const green = Math.round(160 - 48 * t);
        const blue = Math.round(160 + 83 * t);
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${0.09 + (1 - 0.09) * t})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    init();
    draw();
    window.addEventListener('resize', init);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', init);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} />;
}

function MonoTag({ children }: { children: ReactNode }) {
  return <span className="mono-tag">[ {children} ]</span>;
}

function SectionHeading({ tag, title }: { tag: string; title: string }) {
  return (
    <div className="mb-12">
      <MonoTag>{tag}</MonoTag>
      <Typewriter
        as="h2"
        text={title}
        speed={90}
        className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl"
      />
    </div>
  );
}

export { Typewriter, ParticleField, MonoTag, SectionHeading };
