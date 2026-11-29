import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { useScramble } from '../../hooks/useScramble';

interface ScrambleTextProps {
  text: string;
  className?: string;
  duration?: number;
  delay?: number;
  /** Elemento HTML a renderizar (padrão: span) */
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'p';
}

/**
 * Texto que "decodifica" a partir de ruído quando entra na viewport.
 * O texto real fica disponível para leitores de tela via aria-label.
 */
export default function ScrambleText({ text, className, duration, delay, as: Tag = 'span' }: ScrambleTextProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const output = useScramble(text, { duration, delay, start: inView });

  return (
    <Tag ref={ref as never} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{output}</span>
    </Tag>
  );
}
