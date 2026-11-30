import Image from 'next/image';

import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { cvPath, getCopy, getLabels, projectSlugs, skillGroups, skills } from '@/lib/portfolio';
import type { Locale } from '@/lib/portfolio';

import { DownloadIcon } from '@/components/layout/DownloadIcon';

export function HomePage({ locale }: { locale: Locale }) {
  const t = getLabels(locale);
  const { profile, sections } = getCopy(locale);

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
              <a className="button button-secondary" href={cvPath} download>
                <DownloadIcon />
                {t('downloadCv')}
              </a>
            </div>
          </div>
          <Image
            className="hero-portrait"
            src="/images/majed-hmoud-portrait.webp"
            alt={profile.portraitAlt}
            width={600}
            height={480}
            priority
          />
        </section>

        <section className="section section-band" id="skills">
          <div className="shell split-section">
            <div className="section-heading">
              <h2>{sections.skillsTitle}</h2>
            </div>
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group}>
                  <h3>{t(group)}</h3>
                  <ul className="chip-list">
                    {skills[group].map((skill) => (
                      <li key={skill} dir="ltr">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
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
          </div>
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
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
