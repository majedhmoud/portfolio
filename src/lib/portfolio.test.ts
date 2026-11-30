// Each featured project has bilingual content, a public repository, and a shareable URL.
import { describe, expect, it } from 'vitest';

import { portfolioMetadata } from './metadata';
import { getCopy, isProjectSlug, locales, projectPath, projects, projectSlugs } from './portfolio';

describe('Project case studies', () => {
  it.each(projectSlugs)('resolves content and reciprocal language URLs for %s', (slug) => {
    expect(projects[slug].repository).toMatch(/^https:\/\/github\.com\//);

    for (const locale of locales) {
      const project = getCopy(locale).projects[slug];
      const metadata = portfolioMetadata(locale, slug);

      expect(project.contribution.length).toBeGreaterThan(0);
      const diagram = projects[slug].diagram;
      if (diagram) {
        expect(project.diagram).toHaveLength(diagram.length);
      } else {
        expect(project.diagram.length).toBeGreaterThan(0);
      }
      expect(metadata.alternates?.canonical).toBe(projectPath(locale, slug));
      expect(metadata.alternates?.languages).toMatchObject({
        en: projectPath('en', slug),
        ar: projectPath('ar', slug),
      });
    }
  });

  it('rejects unknown or inherited keys', () => {
    expect(isProjectSlug('missing')).toBe(false);
    expect(isProjectSlug('constructor')).toBe(false);
  });
});
