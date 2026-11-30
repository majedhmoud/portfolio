import Image from 'next/image';
import Link from 'next/link';

import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { getCopy, getLabels, profiles, projectPath, projectSlugs } from '@/lib/portfolio';
import type { Locale } from '@/lib/portfolio';

export function HomePage({ locale }: { locale: Locale }) {
  const t = getLabels(locale);
  const { profile, sections, projects } = getCopy(locale);

  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main" tabIndex={-1}>
        <section className="shell hero">
          <div className="hero-copy">
            <h1>{profile.name}</h1>
            <p className="hero-title">{profile.title}</p>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                {t('viewProjects')}
              </a>
              <a
                className="button button-secondary"
                href={profiles.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('github')}
              </a>
            </div>
          </div>
          <Image
            className="hero-portrait"
            src="/images/majed-hmoud.webp"
            alt={profile.portraitAlt}
            width={800}
            height={800}
            priority
          />
        </section>

        <section className="section shell" id="work">
          <div className="section-heading">
            <h2>{sections.projectsTitle}</h2>
          </div>
          <div className="project-grid">
            {projectSlugs.map((slug) => (
              <ProjectCard locale={locale} slug={slug} key={slug} />
            ))}
          </div>
        </section>

        <section className="section section-band" id="notes">
          <div className="shell split-section">
            <div className="section-heading">
              <h2>{sections.notesTitle}</h2>
            </div>
            <div className="notes-list">
              {projectSlugs.map((slug) => {
                const { name, note } = projects[slug];
                return (
                  <article key={slug}>
                    <p className="project-context">{name}</p>
                    <h3>
                      <Link href={`${projectPath(locale, slug)}#build-note`}>{note.title}</Link>
                    </h3>
                    <p>{note.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section shell split-section" id="about">
          <div className="section-heading">
            <h2>{sections.aboutTitle}</h2>
          </div>
          <div className="prose-copy">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="project-links">
              <a
                className="text-link"
                href={profiles.linkedInPost}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('linkedInPost')}
              </a>
              <a
                className="text-link"
                href={profiles.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('moreOnLinkedIn')}
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
