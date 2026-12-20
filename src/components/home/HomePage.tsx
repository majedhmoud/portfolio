import Link from 'next/link';

import { HeroAvatar } from '@/components/home/HeroAvatar';
import { LegacySkillShelf } from '@/components/home/LegacySkillShelf';
import { SkillShelf } from '@/components/home/SkillShelf';
import { StructuredData } from '@/components/home/StructuredData';
import { DownloadIcon } from '@/components/layout/DownloadIcon';
import { ScrollReveal } from '@/components/layout/ScrollReveal';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { cvPath, getCopy, getLabels, projectPath, projectSlugs } from '@/lib/portfolio';
import type { Locale } from '@/lib/portfolio';

export function HomePage({ locale }: { locale: Locale }) {
  const t = getLabels(locale);
  const { profile, sections, experience, projects, skillBooks } = getCopy(locale);
  const internshipProject = 'akf-tender-supplier-management';
  // The family name gets the display accent, as in the reference's two-line headline.
  const [firstName, ...rest] = profile.name.split(' ');
  const lastName = rest.join(' ');

  return (
    <>
      <StructuredData locale={locale} />
      <SiteHeader locale={locale} />
      <main id="main" tabIndex={-1}>
        <section className="shell hero">
          <HeroAvatar locale={locale} alt={profile.portraitAlt} />
          <p className="hero-title">{profile.title}</p>
          <h1>
            <span>{firstName}</span> <span className="hero-name-accent">{lastName}</span>
          </h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              {t('viewProjects')}
            </a>
            <a className="button button-secondary" href={cvPath} download>
              <DownloadIcon />
              {t('downloadCv')}
            </a>
          </div>
        </section>

        <section className="section shell split-section" id="experience">
          <div className="section-heading">
            <h2>{t('experience')}</h2>
          </div>
          <ul className="experience-list">
            {Object.entries(experience).map(([key, entry]) => (
              <li key={key}>
                <details open>
                  <summary>
                    <span className="experience-title">{entry.role}</span>
                    <svg
                      aria-hidden="true"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M5 12h14" />
                      <path className="experience-plus" d="M12 5v14" />
                    </svg>
                    <span className="experience-meta">
                      {entry.organization} · {entry.dates}
                    </span>
                  </summary>
                  <div className="experience-copy">
                    <p className="experience-summary">{entry.summary}</p>
                    {key === 'bytes4future' && (
                      <Link className="text-link" href={projectPath(locale, internshipProject)}>
                        {projects[internshipProject].name}
                      </Link>
                    )}
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </section>

        <section className="section shell" id="work">
          <div className="section-heading" data-reveal="">
            <h2>{sections.projectsTitle}</h2>
          </div>
          <div className="project-grid">
            {projectSlugs.map((slug) => (
              <ProjectCard locale={locale} slug={slug} key={slug} />
            ))}
          </div>
        </section>

        <section className="section section-band" id="skills">
          <div className="shell">
            <div className="section-heading" data-reveal="">
              <h2 id="skills-heading">{sections.skillsTitle}</h2>
            </div>
            <SkillShelf books={skillBooks} />
            <LegacySkillShelf />
          </div>
        </section>

        <section className="section shell split-section" id="about">
          <div className="section-heading" data-reveal="">
            <h2>{sections.aboutTitle}</h2>
          </div>
          <div className="prose-copy" data-reveal="">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
      <ScrollReveal />
    </>
  );
}
