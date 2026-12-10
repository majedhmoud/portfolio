import Link from 'next/link';

import {
  getCopy,
  getLabels,
  projectDates,
  projectDemo,
  projectPath,
  projects,
} from '@/lib/portfolio';
import type { Locale, ProjectSlug } from '@/lib/portfolio';

import { ProjectDiagram } from './ProjectDiagram';

export function ProjectCard({ locale, slug }: { locale: Locale; slug: ProjectSlug }) {
  const project = getCopy(locale).projects[slug];
  const t = getLabels(locale);
  const { award } = projects[slug];
  const demo = projectDemo(slug);

  return (
    <article className="project-card" data-reveal="">
      <ProjectDiagram slug={slug} labels={project.diagram} description={project.alt} />
      <div className="project-card-body">
        <p className="project-context">
          {project.context} · {projectDates(locale, slug)}
        </p>
        {award && <p className="award-badge">{t(award)}</p>}
        <h3>
          <Link href={projectPath(locale, slug)}>{project.name}</Link>
        </h3>
        <p className="project-summary">{project.summary}</p>
        <p className="project-contribution">{project.overview}</p>
        <div className="project-card-footer">
          {demo && (
            <a
              className="button button-primary"
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t('demo')} · ${project.name}`}
            >
              {t('demo')}
            </a>
          )}
          <Link
            className="text-link"
            href={projectPath(locale, slug)}
            aria-label={`${t('caseStudy')} · ${project.name}`}
          >
            {t('caseStudy')}
          </Link>
          <a
            className="plain-link"
            href={projects[slug].repository}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t('repository')} · ${project.name}`}
          >
            {t('github')}
          </a>
        </div>
      </div>
    </article>
  );
}
