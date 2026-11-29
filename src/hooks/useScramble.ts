import { useEffect, useRef, useState } from 'react';

const NOISE = '▒▓░█#@%&$01/\\|<>+=*?!';
const noise = () => NOISE[(Math.random() * NOISE.length) | 0];

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

interface ScrambleOptions {
  /** Duração total da decodificação em ms */
  duration?: number;
  /** Atraso antes de começar em ms */
  delay?: number;
  /** Só inicia quando true (ex.: elemento entrou na viewport) */
  start?: boolean;
}

/**
 * Decodifica o texto a partir de ruído, caractere a caractere,
 * como na referência (ruído -> texto, da esquerda para a direita).
 * Reinicia sempre que `text` muda. Respeita prefers-reduced-motion.
 */
export function useScramble(text: string, { duration = 900, delay = 0, start = true }: ScrambleOptions = {}) {
  // Começa "apagado" (mesma largura) para evitar o flash do texto real antes da decodificação.
  const blank = (s: string) => s.replace(/\S/g, ' ');
  const [output, setOutput] = useState(() => (prefersReducedMotion() ? text : blank(text)));
  const frame = useRef<number>(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setOutput(text);
      return;
    }
    if (!start) {
      setOutput(blank(text));
      return;
    }
    const chars = text.split('');
    const t0 = performance.now() + delay;
    const reveal = chars.map((_, i) => t0 + (i / Math.max(chars.length, 1)) * duration + Math.random() * 120);
    let last = 0;

    const tick = (now: number) => {
      if (now - last >= 40) {
        last = now;
        let done = true;
        let out = '';
        for (let i = 0; i < chars.length; i++) {
          const ch = chars[i];
          if (ch === ' ') { out += ' '; continue; }
          const t = reveal[i] - now;
          if (t > 0) {
            done = false;
            out += t > 260 ? ' ' : noise();
          } else {
            out += ch;
          }
        }
        setOutput(out);
        if (done) return;
      }
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [text, duration, delay, start]);

  return output;
}
