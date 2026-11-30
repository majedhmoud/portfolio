import Link from 'next/link';

import { getCopy, getLabels, projectPath, projects } from '@/lib/portfolio';
import type { Locale, ProjectSlug } from '@/lib/portfolio';

export function ProjectCard({ locale, slug }: { locale: Locale; slug: ProjectSlug }) {
  const project = getCopy(locale).projects[slug];
  const t = getLabels(locale);

  return (
    <article className="project-row">
      <div>
        <p className="project-context">{project.context}</p>
        <h3>{project.name}</h3>
      </div>
      <div>
        <p className="project-summary">{project.summary}</p>
        <p className="project-contribution">{project.overview}</p>
        <div className="project-links">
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
            aria-label={`${t('repository')} · ${project.name}`}
          >
            {t('github')}
          </a>
        </div>
      </div>
    </article>
  );
}
