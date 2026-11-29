import ProjectCard from '../ProjectCard';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import { useLanguage } from '../../hooks/useLanguage';
import { projects } from '../../data/projects';

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-24 md:py-32">
      <SectionHeading index="03" command={t('projects.command')} title={t('main.projectsTitle')} id="projects-title" />

      <ol className="grid gap-6 md:grid-cols-2 md:gap-8">
        {projects.map((project, i) => (
          <li key={project.id} className={i === 0 ? 'md:col-span-2' : undefined}>
            <Reveal delay={(i % 2) * 0.08}>
              <ProjectCard project={project} index={i} total={projects.length} featured={i === 0} />
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
