import type { CSSProperties } from 'react';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import { useLanguage } from '../../hooks/useLanguage';
import { skillGroups, type SkillGroup } from '../../data/skills';

/** Ajusta o grid para não deixar células vazias: 5 grupos em 2 ou 3 colunas. */
const spanClass: Record<SkillGroup['key'], string> = {
  mobile: '',
  backend: '',
  frontend: '',
  data: 'lg:col-span-2',
  tools: 'sm:col-span-2 lg:col-span-1',
};

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" aria-labelledby="skills-title" className="py-24 md:py-32">
      <SectionHeading index="02" command={t('skills.command')} title={t('main.skillsTitle')} id="skills-title" />

      <div className="grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal
            key={group.key}
            delay={i * 0.06}
            className={`${spanClass[group.key]} border-r border-b border-line bg-bg p-6 transition-colors hover:bg-surface`}
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-dim">
              <span>{group.path}</span>
              <span className="text-red">{String(group.skills.length).padStart(2, '0')}</span>
            </div>

            <h3 className="mt-3 mb-5 font-mono text-lg font-bold text-ink">{t(`skills.groups.${group.key}`)}</h3>

            <ul className="space-y-3">
              {group.skills.map((skill) => {
                const Icon = skill.icon;
                return (
                  <li
                    key={skill.name}
                    className="group flex items-center gap-3 font-mono text-sm text-muted transition-colors hover:text-ink"
                  >
                    <span
                      className="shrink-0 transition-colors group-hover:text-[var(--brand)]"
                      style={{ '--brand': skill.color } as CSSProperties}
                    >
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="whitespace-nowrap">{skill.name}</span>
                    <span className="flex-1 border-b border-dotted border-line" aria-hidden="true" />
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
