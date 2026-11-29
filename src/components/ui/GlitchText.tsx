import { useEffect, useRef, type ReactNode } from 'react';
import { prefersReducedMotion } from '../../hooks/useScramble';

interface GlitchTextProps {
  children: ReactNode;
  className?: string;
  /** Intervalo mínimo/máximo entre rajadas de glitch (ms) */
  minGap?: number;
  maxGap?: number;
}

/**
 * Aplica aberração cromática constante e, em intervalos aleatórios,
 * uma rajada curta de glitch (deslocamento + skew + clip). Sutil por padrão.
 */
export default function GlitchText({ children, className = '', minGap = 3500, maxGap = 8000 }: GlitchTextProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let timer: number;
    const schedule = () => {
      timer = window.setTimeout(() => {
        const el = ref.current;
        if (el) {
          el.classList.remove('glitching');
          void el.offsetWidth; // reinicia a animação
          el.classList.add('glitching');
        }
        schedule();
      }, minGap + Math.random() * (maxGap - minGap));
    };
    schedule();
    return () => window.clearTimeout(timer);
  }, [minGap, maxGap]);

  return (
    <span
      ref={ref}
      className={`chroma inline-block ${className}`}
      onAnimationEnd={(e) => e.currentTarget.classList.remove('glitching')}
    >
      {children}
    </span>
  );
}
