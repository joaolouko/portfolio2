import { Fragment, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../hooks/useLanguage';

const NAV_ITEMS = [
  { key: 'about', id: 'about', index: '01' },
  { key: 'skills', id: 'skills', index: '02' },
  { key: 'projects', id: 'projects', index: '03' },
  { key: 'contact', id: 'contact', index: '04' },
] as const;

type SectionId = (typeof NAV_ITEMS)[number]['id'];

const LANGS = [
  { code: 'pt', label: 'PT' },
  { code: 'en', label: 'EN' },
] as const;

function LanguageSwitch() {
  const { switchLanguage, t, currentLanguage } = useLanguage();

  return (
    <div role="group" aria-label={t('header.language')} className="flex items-center gap-2 font-mono text-xs">
      {LANGS.map((lang, i) => {
        const active = currentLanguage.startsWith(lang.code);
        return (
          <Fragment key={lang.code}>
            {i > 0 && (
              <span aria-hidden="true" className="text-dim">
                /
              </span>
            )}
            <button
              type="button"
              aria-pressed={active}
              onClick={() => switchLanguage(lang.code)}
              className={`relative px-1 py-1 transition-colors ${active ? 'text-ink' : 'text-dim hover:text-ink'}`}
            >
              {lang.label}
              {active && <span aria-hidden="true" className="absolute inset-x-0 -bottom-0.5 h-px bg-cyan" />}
            </button>
          </Fragment>
        );
      })}
    </div>
  );
}

export default function Header() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [activeId, setActiveId] = useState<SectionId | null>(null);

  // Fundo do header ao rolar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Seção ativa na navegação
  useEffect(() => {
    const sections = NAV_ITEMS.map(({ id }) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          setActiveId((prev) => (entry.isIntersecting ? id : prev === id ? null : prev));
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Menu mobile: Escape, trava de scroll do body e fechamento ao voltar para desktop
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Conteúdo por trás do overlay fica inerte (fora do Tab e do leitor de tela)
    const background = [document.getElementById('content'), document.querySelector('footer')];
    background.forEach((el) => el?.setAttribute('inert', ''));
    const focusFrame = requestAnimationFrame(() => {
      document.querySelector<HTMLAnchorElement>('#mobile-menu a')?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const onBreakpoint = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    desktopQuery.addEventListener('change', onBreakpoint);

    return () => {
      document.body.style.overflow = previousOverflow;
      cancelAnimationFrame(focusFrame);
      background.forEach((el) => el?.removeAttribute('inert'));
      window.removeEventListener('keydown', onKeyDown);
      desktopQuery.removeEventListener('change', onBreakpoint);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:bg-ink focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-bg"
      >
        {t('header.skipToContent')}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 h-16 border-b transition-colors duration-300 ${
          scrolled ? 'border-line bg-black/80 backdrop-blur-md' : 'border-transparent'
        }`}
      >
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="chroma-hover font-mono text-sm text-ink">
            <span className="text-cyan">jp</span>
            <span className="text-dim">@</span>dev
            <span className="text-dim">:~$</span>
            <span aria-hidden="true" className="ml-1 animate-caret text-cyan">
              ▍
            </span>
          </a>

          <div className="flex items-center gap-6">
            <nav className="hidden md:block">
              <ul className="flex items-center gap-8">
                {NAV_ITEMS.map(({ key, id, index }) => {
                  const isActive = activeId === id;
                  const bracketVisibility = isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100';
                  return (
                    <li key={key}>
                      <a
                        href={`#${id}`}
                        aria-current={isActive ? 'true' : undefined}
                        className={`group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest transition-colors hover:text-ink ${
                          isActive ? 'text-ink' : 'text-muted'
                        }`}
                      >
                        <span className="text-red">{index}</span>
                        <span className="relative">
                          <span
                            aria-hidden="true"
                            className={`absolute -left-3 text-cyan transition-opacity ${bracketVisibility}`}
                          >
                            [
                          </span>
                          {t(`header.${key}`)}
                          <span
                            aria-hidden="true"
                            className={`absolute -right-3 text-cyan transition-opacity ${bracketVisibility}`}
                          >
                            ]
                          </span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="hidden md:block">
              <LanguageSwitch />
            </div>

            <button
              ref={toggleRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? t('header.closeMenu') : t('header.openMenu')}
              onClick={() => setMenuOpen((open) => !open)}
              className="flex h-10 w-10 items-center justify-center md:hidden"
            >
              <span className="relative block h-3 w-6">
                <span
                  className={`absolute left-0 top-0 h-px w-6 bg-ink transition-transform duration-300 ${
                    menuOpen ? 'translate-y-[5px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 top-[5px] h-px w-6 bg-ink transition-opacity duration-200 ${
                    menuOpen ? 'opacity-0' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 top-[10px] h-px w-6 bg-ink transition-transform duration-300 ${
                    menuOpen ? '-translate-y-[5px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Fora do <header>: o backdrop-blur dele quebraria o posicionamento fixed */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col justify-between bg-black/95 px-5 pb-8 pt-10 backdrop-blur md:hidden"
          >
            <nav>
              <ul className="space-y-2">
                {NAV_ITEMS.map(({ key, id, index }, i) => (
                  <motion.li
                    key={key}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.06, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={`#${id}`}
                      onClick={closeMenu}
                      aria-current={activeId === id ? 'true' : undefined}
                      className={`flex items-baseline gap-4 py-3 font-mono text-2xl transition-colors hover:text-ink ${
                        activeId === id ? 'text-ink' : 'text-muted'
                      }`}
                    >
                      <span className="text-xs text-red">{index}</span>
                      {t(`header.${key}`)}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="border-t border-line pt-6">
              <LanguageSwitch />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
