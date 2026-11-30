import Image from 'next/image';

import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { getCopy, getLabels, profiles, projectSlugs, skills } from '@/lib/portfolio';
import type { Locale } from '@/lib/portfolio';

export function HomePage({ locale }: { locale: Locale }) {
  const t = getLabels(locale);
  const { profile, sections, experience, skillGroups, certifications } = getCopy(locale);

  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main" tabIndex={-1}>
        <section className="shell hero">
          <div className="hero-copy">
            <p className="availability">
              <span aria-hidden="true" />
              {t('status')}
            </p>
            <h1>{profile.name}</h1>
            <p className="hero-title">{profile.title}</p>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                {t('viewProjects')}
              </a>
              <a className="button button-secondary" href={profiles.github}>
                {t('github')}
              </a>
              <a className="plain-link" href={profiles.linkedin}>
                {t('linkedin')}
              </a>
            </div>
            <p className="hero-meta">
              <span>{t('location')}</span>
              <span aria-hidden="true">·</span>
              <span>{profile.relocation}</span>
            </p>
          </div>
          <div className="portrait-stage">
            <div className="portrait-frame">
              <Image
                src="/images/majed-hmoud.webp"
                alt={profile.portraitAlt}
                width={800}
                height={800}
                priority
              />
            </div>
          </div>
        </section>

        <section className="section shell" id="work">
          <div className="section-heading">
            <h2>{sections.projectsTitle}</h2>
            <p>{sections.projectsIntro}</p>
          </div>
          <div className="project-grid">
            {projectSlugs.map((slug) => (
              <ProjectCard locale={locale} slug={slug} key={slug} />
            ))}
          </div>
        </section>

        <section className="section section-band" id="about">
          <div className="shell split-section">
            <div className="section-heading">
              <h2>{sections.aboutTitle}</h2>
              <p>{profile.languages}</p>
            </div>
            <div className="prose-copy">
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="section shell split-section" id="experience">
          <div className="section-heading">
            <h2>{sections.experienceTitle}</h2>
          </div>
          <ol className="timeline">
            {experience.map((item) => (
              <li key={item.role}>
                <div className="timeline-title">
                  <h3>{item.role}</h3>
                  <p>{item.dates}</p>
                </div>
                <p className="timeline-organization">{item.organization}</p>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="section section-band" id="skills">
          <div className="shell">
            <div className="section-heading">
              <h2>{sections.skillsTitle}</h2>
            </div>
            <div className="skills-grid">
              {Object.entries(skills).map(([group, technologies]) => {
                const { title, description } = skillGroups[group as keyof typeof skills];
                return (
                  <article key={group}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <ul className="chip-list">
                      {technologies.map((technology) => (
                        <li dir="ltr" key={technology}>
                          {technology}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section shell split-section" id="education">
          <div className="section-heading">
            <h2>{sections.educationTitle}</h2>
            <div className="degree">
              <h3>{sections.degree}</h3>
              <p>{sections.university}</p>
              <p>
                <bdi dir="ltr">{sections.degreeDates}</bdi>
              </p>
            </div>
          </div>
          <div className="credentials">
            <h3>{sections.credentialTitle}</h3>
            <ul>
              {certifications.map((certificate) => (
                <li key={certificate.name}>
                  <div>
                    <strong>{certificate.name}</strong>
                    <p>{certificate.issuer}</p>
                  </div>
                  <p>{certificate.date}</p>
                </li>
              ))}
            </ul>
            <a className="text-link" href={profiles.certifications}>
              {t('certificateLink')}
            </a>
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
