import type { MetadataRoute } from 'next';

import { homePath, locales, projectPath, projectSlugs, siteUrl } from '@/lib/portfolio';
import type { Locale } from '@/lib/portfolio';

export const dynamic = 'force-static';

// Each entry lists its other-language version, matching the hreflang links in the page head.
function entry(path: (locale: Locale) => string, locale: Locale, priority: number) {
  return {
    url: `${siteUrl}${path(locale)}`,
    priority,
    alternates: {
      languages: {
        en: `${siteUrl}${path('en')}`,
        ar: `${siteUrl}${path('ar')}`,
        'x-default': `${siteUrl}${path('en')}`,
      },
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) => [
    entry(homePath, locale, 1),
    ...projectSlugs.map((slug) => entry((language) => projectPath(language, slug), locale, 0.8)),
  ]);
}
