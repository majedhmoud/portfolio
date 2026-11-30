import Link from 'next/link';

import { getCopy, getLabels, projectPath, projects } from '@/lib/portfolio';
import type { Locale, ProjectSlug } from '@/lib/portfolio';

import { ProjectDiagram } from './ProjectDiagram';

export function ProjectCard({ locale, slug }: { locale: Locale; slug: ProjectSlug }) {
  const project = getCopy(locale).projects[slug];
  const { technologies } = projects[slug];
  const t = getLabels(locale);

  return (
    <article className="project-card">
      <ProjectDiagram slug={slug} labels={project.diagram} description={project.alt} />
      <div className="project-card-body">
        <p className="project-context">{project.context}</p>
        <h3>
          <Link href={projectPath(locale, slug)}>{project.name}</Link>
        </h3>
        <p className="project-summary">{project.summary}</p>
        <ul className="chip-list">
          {technologies.slice(0, 4).map((technology) => (
            <li key={technology} dir="ltr">
              {technology}
            </li>
          ))}
        </ul>
        <div className="project-card-footer">
          <Link
            className="text-link"
            href={projectPath(locale, slug)}
            aria-label={`${t('caseStudy')} · ${project.name}`}
          >
            {t('caseStudy')}
          </Link>
        </div>
      </div>
    </article>
  );
}
