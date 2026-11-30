import Link from 'next/link';

import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import {
  getCopy,
  getLabels,
  homePath,
  projectDates,
  projectDemo,
  projectPath,
  projects,
  projectSlugs,
} from '@/lib/portfolio';
import type { Locale, ProjectSlug } from '@/lib/portfolio';

import { ProjectDiagram } from './ProjectDiagram';
import { ProjectStructuredData } from './ProjectStructuredData';

export function ProjectPage({ locale, slug }: { locale: Locale; slug: ProjectSlug }) {
  const copy = getCopy(locale);
  const project = copy.projects[slug];
  const { technologies, repository, documentation, diagram, award } = projects[slug];
  const demo = projectDemo(slug);
  const t = getLabels(locale);
  const next = projectSlugs[(projectSlugs.indexOf(slug) + 1) % projectSlugs.length];

  return (
    <>
      <ProjectStructuredData locale={locale} slug={slug} />
      <SiteHeader locale={locale} project={slug} />
      <main className="shell case-page" id="main" tabIndex={-1}>
        <Link className="text-link case-back" href={`${homePath(locale)}#work`}>
          {t('back')}
        </Link>
        <header className="case-heading">
          <p className="project-context">
            {project.context} · {projectDates(locale, slug)}
          </p>
          {award && <p className="award-badge">{t(award)}</p>}
          <h1>{project.name}</h1>
          <p className="case-intro">{project.summary}</p>
          <div className="case-details">
            <p>{project.role}</p>
            {demo && (
              <a
                className="button button-primary"
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('demo')}
              </a>
            )}
            <a
              className="button button-secondary"
              href={repository}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('repository')}
            </a>
          </div>
        </header>
        <div className="case-layout">
          <div className="case-content">
            <section className="case-section">
              <h2>{t('challenge')}</h2>
              <p>{project.challenge}</p>
            </section>
            <section className="case-section">
              <h2>{t('contribution')}</h2>
              <ul>
                {project.contribution.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </section>
            <section className="case-section">
              <h2>{t(diagram ? 'decisions' : 'teamDecisions')}</h2>
              {project.decisions.map((decision) => (
                <div className="decision" key={decision.title}>
                  <h3>{decision.title}</h3>
                  <p>{decision.description}</p>
                </div>
              ))}
            </section>
            <section className="case-section" id="build-note">
              <p className="project-context">{t('buildNote')}</p>
              <h2>{project.note.title}</h2>
              <p>{project.note.detail}</p>
              <a
                className="text-link"
                href={documentation}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('documentation')}
              </a>
            </section>
            <section className="case-section">
              <h2>{t('outcome')}</h2>
              <p>{project.outcome}</p>
            </section>
          </div>
          <aside className="case-aside">
            <section>
              <h2>{t(diagram ? 'architecture' : 'workflow')}</h2>
              <ProjectDiagram slug={slug} labels={project.diagram} description={project.alt} />
            </section>
            <section className="case-stack">
              <h2>{t('stack')}</h2>
              <ul className="chip-list">
                {technologies.map((technology) => (
                  <li key={technology} dir="ltr">
                    {technology}
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
        <nav className="case-next" aria-label={t('next')}>
          <p>{t('next')}</p>
          <Link className="text-link" href={projectPath(locale, next)}>
            {copy.projects[next].name}
          </Link>
        </nav>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
