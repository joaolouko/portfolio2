import { useLanguage } from '../../hooks/useLanguage';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';

const STACK = ['Flutter/Dart', 'C#/.NET', 'React', 'TypeScript', 'PostgreSQL', 'SQLite'];

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" aria-labelledby="about-title" className="py-24 md:py-32">
      <SectionHeading
        index="01"
        command={`cat ${t('about.fileName')}`}
        title={t('main.aboutMe')}
        id="about-title"
      />

      <div className="grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <p className="text-balance font-sans text-xl leading-snug text-ink sm:text-2xl md:text-[1.75rem]">
            {t('main.aboutMeText')}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-5">
          <div className="border border-line bg-surface font-mono text-sm">
            <div className="flex justify-between gap-4 border-b border-line px-4 py-2 text-[11px] text-dim">
              <span>{t('about.fileName')}</span>
              <span>-rw-r--r--</span>
            </div>

            <dl className="grid grid-cols-[auto_1fr] items-start gap-x-6 gap-y-3 p-4">
              <dt className="text-dim">{t('about.locationLabel')}</dt>
              <dd className="text-ink">{t('hero.location')}</dd>

              <dt className="text-dim">{t('about.stackLabel')}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {STACK.map((item) => (
                    <li
                      key={item}
                      className="border border-line px-2 py-0.5 text-xs text-muted transition hover:border-cyan hover:text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
