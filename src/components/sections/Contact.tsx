import { useEffect, useState } from 'react';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import { useLanguage } from '../../hooks/useLanguage';
import { contacts } from '../../data/contacts';

const COPY_FEEDBACK_MS = 1500;

export default function Contact() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState<{ key: string } | null>(null);
  const [email] = contacts;

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(null), COPY_FEEDBACK_MS);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied({ key });
    } catch {
      // Clipboard indisponível: não há feedback a mostrar
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 md:py-32">
      <SectionHeading index="04" command={t('contact.command')} title={t('main.contactTitle')} id="contact-title" />

      <div className="grid gap-10 md:grid-cols-5">
        <div className="md:col-span-2">
          <Reveal>
            <p className="max-w-md font-sans text-lg leading-relaxed text-muted">{t('main.contactText')}</p>

            <a
              href={email.href}
              className="group mt-8 inline-flex max-w-full items-start gap-3 font-mono text-lg text-ink break-all sm:text-xl"
            >
              <span className="relative">
                {email.value}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-cyan transition-transform duration-500 group-hover:scale-x-100"
                />
              </span>
              <span
                aria-hidden="true"
                className="inline-block shrink-0 text-cyan transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              >
                ↗
              </span>
            </a>
          </Reveal>
        </div>

        <div className="md:col-span-3">
          <Reveal delay={0.1}>
            <div className="border border-line bg-surface">
              <div className="relative flex items-center border-b border-line px-4 py-2.5">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 bg-line-strong" />
                  <span className="h-2 w-2 bg-line-strong" />
                  <span className="h-2 w-2 bg-line-strong" />
                </span>
                <span className="absolute left-1/2 -translate-x-1/2 font-mono text-[11px] text-dim">contact.sh</span>
              </div>

              <div className="space-y-1 p-5 font-mono text-sm sm:p-6">
                <p>
                  <span className="text-cyan">$</span> {t('contact.command')}
                </p>

                <ul className="space-y-4 py-3">
                  {contacts.map((contact) => {
                    const isCopied = copied?.key === contact.key;
                    return (
                      <li key={contact.key} className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <span className="w-full text-red sm:w-24">
                          <span className="text-dim">→</span> {contact.label}
                        </span>
                        <a
                          href={contact.href}
                          target={contact.external ? '_blank' : undefined}
                          rel={contact.external ? 'noopener noreferrer' : undefined}
                          className="min-w-0 flex-1 break-all text-ink transition-colors hover:text-cyan"
                        >
                          {contact.value}
                          {contact.external && <span className="sr-only"> {t('projects.opensInNewTab')}</span>}
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy(contact.key, contact.value)}
                          aria-label={`${isCopied ? t('contact.copied') : t('contact.copy')}: ${contact.label}`}
                          className={`shrink-0 border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider transition-colors hover:border-cyan hover:text-ink ${
                            isCopied ? 'border-cyan text-cyan' : 'border-line text-dim'
                          }`}
                        >
                          <span aria-hidden="true">{isCopied ? t('contact.copied') : t('contact.copy')}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <p>
                  <span className="text-cyan">$</span>{' '}
                  <span aria-hidden="true" className="animate-caret text-cyan">
                    ▍
                  </span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
