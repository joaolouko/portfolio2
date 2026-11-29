import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';
import { useScramble } from '../../hooks/useScramble';
import GlitchText from '../ui/GlitchText';
import FotoPerfil from '../../img/perfil.webp';

const ROLE_INTERVAL_MS = 2800;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Linha do nome que decodifica a partir de ruído ao montar. */
function NameLine({ text, delay }: { text: string; delay: number }) {
  const output = useScramble(text, { duration: 1100, delay });
  return <span aria-hidden="true">{output}</span>;
}

/** Papel profissional que cicla e decodifica a cada troca. */
function RotatingRole({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % roles.length), ROLE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [roles.length]);

  const role = roles[index];
  const output = useScramble(role, { duration: 600 });

  return (
    <p className="mt-6 min-h-[2rem] font-mono text-lg text-ink sm:text-2xl">
      <span className="text-red" aria-hidden="true">{'> '}</span>
      <span aria-hidden="true">{output}</span>
      <span className="ml-1 text-cyan animate-caret" aria-hidden="true">▍</span>
      <span className="sr-only">{role}</span>
    </p>
  );
}

export default function Hero() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  const roles = [t('main.role1'), t('main.role2'), t('main.role3')];

  return (
    <section
      id="top"
      aria-label="João Pires"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16"
    >
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
        {/* Coluna de texto */}
        <div className="min-w-0">
          <p className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-muted">
            <span className="inline-block size-1.5 bg-cyan animate-blink" aria-hidden="true" />
            <span>[ {t('hero.status')} ]</span>
          </p>

          <p className="mt-8 font-mono text-sm text-muted">
            <span className="text-cyan" aria-hidden="true">$</span> {t('hero.prompt')}
          </p>

          <h1
            aria-label="João Pires"
            className="mt-6 flex flex-col font-mono text-[clamp(3.25rem,11vw,8.5rem)] leading-[0.9] font-extrabold tracking-tighter uppercase text-ink"
          >
            <GlitchText>
              <NameLine text="JOÃO" delay={200} />
            </GlitchText>
            <span className="flex items-baseline">
              <GlitchText>
                <NameLine text="PIRES" delay={450} />
              </GlitchText>
              <span className="ml-2 text-red animate-caret" aria-hidden="true">_</span>
            </span>
          </h1>

          <RotatingRole roles={roles} />

          <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-muted sm:text-lg">
            {t('main.title')}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 border border-ink bg-ink px-6 py-3 font-mono text-sm text-bg transition-colors hover:bg-transparent hover:text-ink"
            >
              <span className="chroma-hover">{t('hero.ctaProjects')}</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center border border-line-strong px-6 py-3 font-mono text-sm text-ink transition-colors hover:border-cyan hover:text-cyan"
            >
              <span className="chroma-hover">{t('hero.ctaContact')}</span>
            </a>
          </div>
        </div>

        {/* Retrato */}
        <motion.div
          className="group order-first mx-0 w-full max-w-[220px] sm:max-w-[300px] lg:order-none lg:mx-auto lg:max-w-[340px]"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE_OUT }}
        >
          <div className="relative aspect-[4/5]">
            <span aria-hidden="true" className="absolute -top-2 -left-2 size-[18px] border-t border-l border-cyan" />
            <span aria-hidden="true" className="absolute -top-2 -right-2 size-[18px] border-t border-r border-red" />
            <span aria-hidden="true" className="absolute -bottom-2 -left-2 size-[18px] border-b border-l border-red" />
            <span aria-hidden="true" className="absolute -bottom-2 -right-2 size-[18px] border-b border-r border-cyan" />

            <div className="scanlines relative h-full overflow-hidden border border-line bg-surface">
              <img
                src={FotoPerfil}
                alt={t('hero.photoAlt')}
                width={680}
                height={850}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover grayscale contrast-125 transition duration-700 group-hover:grayscale-0 group-hover:contrast-100"
              />
              {/* Deslocamento RGB no hover: cópias tingidas em vermelho e ciano */}
              <img
                src={FotoPerfil}
                alt=""
                aria-hidden="true"
                width={680}
                height={850}
                className="pointer-events-none absolute inset-0 h-full w-full -translate-x-[3px] object-cover mix-blend-screen opacity-0 transition-opacity duration-300 group-hover:opacity-60 [filter:grayscale(1)_sepia(1)_saturate(6)_hue-rotate(-50deg)]"
              />
              <img
                src={FotoPerfil}
                alt=""
                aria-hidden="true"
                width={680}
                height={850}
                className="pointer-events-none absolute inset-0 h-full w-full translate-x-[3px] object-cover mix-blend-screen opacity-0 transition-opacity duration-300 group-hover:opacity-60 [filter:grayscale(1)_sepia(1)_saturate(6)_hue-rotate(130deg)]"
              />
            </div>
          </div>

          <div className="mt-5 flex justify-between gap-4 font-mono text-[11px] text-dim">
            <span className="flex items-center gap-2">
              <span className="text-red animate-blink" aria-hidden="true">●</span>
              <span>IMG_0001.JPEG</span>
            </span>
            <span>{t('hero.location')}</span>
          </div>
        </motion.div>
      </div>

      {/* Indicador de rolagem */}
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 font-mono text-[11px] tracking-widest text-dim uppercase md:flex">
        <span>{t('hero.scroll')}</span>
        <span className="relative h-8 w-px overflow-hidden bg-line-strong" aria-hidden="true">
          {!reduceMotion && (
            <motion.span
              className="absolute inset-x-0 top-0 h-3 bg-cyan"
              animate={{ y: ['-100%', '250%'] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
            />
          )}
        </span>
      </div>
    </section>
  );
}
