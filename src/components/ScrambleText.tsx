import { useEffect, useRef, useState } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+[]{}|;:,.<>?~';

interface ScrambleTextProps {
  text: string;
  speed?: number;
  scrambleLetters?: number;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

export default function ScrambleText({
  text,
  speed = 96,
  scrambleLetters = 10,
  className = '',
  as = 'span',
}: ScrambleTextProps) {
  const Tag = as;
  const [progress, setProgress] = useState(0);
  const [scrambled, setScrambled] = useState('');
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const stepMs = 1 / (speed / 100) / (text.length + scrambleLetters) * 1000;
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 1) {
          clearInterval(interval);
          return 1;
        }
        return p + stepMs / 300;
      });
    }, 16);
    return () => clearInterval(interval);
  }, [inView, speed, text.length, scrambleLetters]);

  useEffect(() => {
    if (progress >= 1) {
      setScrambled(text);
      return;
    }
    let out = '';
    for (let i = 0; i < text.length; i++) {
      const idx = i / text.length;
      if (progress >= idx + 0.05) out += text[i];
      else if (progress > idx - 0.05 && text[i] !== ' ') out += CHARS[Math.floor(Math.random() * CHARS.length)];
      else out += text[i] === ' ' ? ' ' : '\u00A0';
    }
    setScrambled(out);
  }, [progress, text]);

  return (
    <Tag ref={ref as never} className={className}>
      {scrambled}
    </Tag>
  );
}
