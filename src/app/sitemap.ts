import type { MetadataRoute } from 'next';

import { homePath, locales, projectPath, projectSlugs, siteUrl } from '@/lib/portfolio';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) => [
    { url: `${siteUrl}${homePath(locale)}` },
    ...projectSlugs.map((slug) => ({ url: `${siteUrl}${projectPath(locale, slug)}` })),
  ]);
}
