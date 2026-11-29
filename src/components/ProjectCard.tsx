import type { ReactNode } from 'react';
import { FaGithub } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import { useLanguage } from '../hooks/useLanguage';
import type { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  /** Posição 0-based na lista */
  index: number;
  total: number;
  /** Card em destaque: largura total, imagem à esquerda no desktop */
  featured?: boolean;
}

const pad = (n: number) => String(n).padStart(2, '0');

export default function ProjectCard({ project, index, total, featured = false }: ProjectCardProps) {
  const { t } = useLanguage();
  const { id, name, image, web, link, technologies } = project;

  const img = (
    <img
      src={image}
      alt={t('projects.previewAlt', { name })}
      loading="lazy"
      decoding="async"
      className="absolute inset-0 h-full w-full object-cover object-top grayscale-[60%] brightness-90 transition duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0 group-hover:brightness-100"
    />
  );

  return (
    <article
      className={`group relative grid border border-line bg-surface transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-line-strong ${
        featured ? 'md:grid-cols-12' : ''
      }`}
    >
      {/* Canto decorativo que aparece no hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 z-20 h-2.5 w-2.5 border-t border-r border-cyan opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Imagem */}
      <div
        className={`relative aspect-[16/10] overflow-hidden scanlines border-b border-line bg-surface-2 ${
          featured ? 'md:col-span-7 md:aspect-auto md:min-h-[320px] md:border-r md:border-b-0' : ''
        }`}
      >
        {web ? (
          <a href={web} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="absolute inset-0 block">
            {img}
          </a>
        ) : (
          img
        )}

        {/* Camadas de aberração cromática no hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-[2px] bg-red/0 mix-blend-screen transition-colors duration-500 group-hover:bg-red/10"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 translate-x-[2px] bg-cyan/0 mix-blend-screen transition-colors duration-500 group-hover:bg-cyan/10"
        />

        <span className="absolute top-3 left-3 z-10 bg-black/70 px-2 py-1 font-mono text-[11px] text-muted">
          {pad(index + 1)}/{pad(total)}
        </span>
      </div>

      {/* Conteúdo */}
      <div className={`relative flex flex-col gap-6 p-6 sm:p-8 ${featured ? 'md:col-span-5' : ''}`}>
        <p className="font-mono text-[11px] break-all text-dim">./{id}</p>

        <h3 className="chroma-hover font-mono text-2xl font-bold tracking-tight text-ink sm:text-3xl">{name}</h3>

        <ul className="flex flex-wrap gap-2">
          {technologies.map((tech) => {
            const Icon = tech.icon;
            return (
              <li
                key={tech.name}
                className="inline-flex items-center gap-1.5 border border-line px-2.5 py-1 font-mono text-xs text-muted"
              >
                <Icon size={13} aria-hidden="true" />
                {tech.name}
              </li>
            );
          })}
        </ul>

        {(web || link) && (
          <div className="mt-auto flex flex-wrap gap-3 pt-2">
            {web && (
              <ActionLink href={web} primary>
                {t('projects.visit')}
                <FiArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </ActionLink>
            )}
            {link && (
              <ActionLink href={link}>
                <FaGithub size={16} aria-hidden="true" />
                {t('projects.code')}
              </ActionLink>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

interface ActionLinkProps {
  href: string;
  primary?: boolean;
  children: ReactNode;
}

function ActionLink({ href, primary = false, children }: ActionLinkProps) {
  const { t } = useLanguage();
  const base =
    'group/btn inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-sm transition-colors';
  const variant = primary
    ? 'border-ink bg-ink text-bg hover:bg-transparent hover:text-ink'
    : 'border-line-strong text-ink hover:border-cyan hover:text-cyan';

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} ${variant}`}>
      {children}
      <span className="sr-only">{t('projects.opensInNewTab')}</span>
    </a>
  );
}
