import { useLanguage } from '../hooks/useLanguage';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <p className="mb-8 font-mono text-xs text-dim">
          [ EOF ]
          <span aria-hidden="true" className="ml-1 animate-blink text-cyan">
            _
          </span>
        </p>

        <div className="flex flex-col items-center justify-between gap-4 font-mono text-xs text-dim md:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {t('footer.copyright')}
          </p>

          <p className="hidden sm:block">{t('footer.builtWith')}</p>

          <a href="#top" className="transition-colors hover:text-cyan">
            ↑ {t('footer.backToTop')}
          </a>
        </div>
      </div>
    </footer>
  );
}
