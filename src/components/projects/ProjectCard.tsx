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

import { MountedPrint } from './MountedPrint';
import { ProjectMedia } from './ProjectMedia';

export function ProjectCard({ locale, slug }: { locale: Locale; slug: ProjectSlug }) {
  const project = getCopy(locale).projects[slug];
  const t = getLabels(locale);
  const { award, cover, repository, technologies } = projects[slug];
  const demo = projectDemo(slug);

  return (
    <article className="project-card" data-reveal="">
      <MountedPrint>
        <ProjectMedia
          cover={cover}
          demo={demo}
          demoLabel={t('demo')}
          loadingLabel={t('demoLoading')}
          title={project.name}
          puzzleLab={slug === 'mini-project-01-team-2'}
        >
          <ul className="project-skills" aria-label={t('stack')}>
            {technologies.map((technology) => (
              <li key={technology} dir="ltr">
                {technology}
              </li>
            ))}
          </ul>
        </ProjectMedia>
      </MountedPrint>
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
          <Link
            className="button button-primary"
            href={projectPath(locale, slug)}
            aria-label={`${t('caseStudy')} · ${project.name}`}
          >
            {t('caseStudy')}
          </Link>
          <a
            className="button button-secondary"
            href={repository}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t('repository')} · ${project.name}`}
          >
            {t('github')}
          </a>
          {demo && (
            <a
              className="plain-link"
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t('demoOnYouTube')} · ${project.name}`}
            >
              {t('demoOnYouTube')}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
