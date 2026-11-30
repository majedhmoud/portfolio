import type { Metadata } from 'next';

import {
  getCopy,
  getLabels,
  homePath,
  projectPath,
  projects as projectData,
  siteUrl,
} from '@/lib/portfolio';
import type { Locale, ProjectSlug } from '@/lib/portfolio';

export function portfolioMetadata(locale: Locale, slug?: ProjectSlug): Metadata {
  const { profile, projects } = getCopy(locale);
  const t = getLabels(locale);
  const path = (language: Locale) => (slug ? projectPath(language, slug) : homePath(language));
  const canonical = path(locale);
  const title = slug
    ? `${projects[slug].name}: ${t('caseStudyLabel')} | ${profile.name}`
    : profile.seoTitle;
  const description = slug ? caseStudyDescription(locale, slug) : profile.metaDescription;
  const image = {
    // Bump the version whenever the image changes, so link previews fetch the new file.
    url: `/images/social-${locale}.jpg?v=2`,
    width: 1200,
    height: 630,
    alt: `${profile.name} · ${profile.title}`,
  };

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    authors: [{ name: profile.name, url: siteUrl }],
    creator: profile.name,
    alternates: {
      canonical,
      languages: { en: path('en'), ar: path('ar'), 'x-default': path('en') },
    },
    openGraph: {
      type: 'website',
      url: canonical,
      siteName: profile.name,
      locale: locale === 'ar' ? 'ar_SY' : 'en_US',
      alternateLocale: locale === 'ar' ? 'en_US' : 'ar_SY',
      title,
      description,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

// Search results show roughly 150 characters, so a short summary gets the project's main
// technologies appended to give searchers more to match on.
function caseStudyDescription(locale: Locale, slug: ProjectSlug) {
  const { summary } = getCopy(locale).projects[slug];
  if (summary.length >= 120) return summary;
  const stack = projectData[slug].technologies.slice(0, 3).join(', ');
  return `${summary} ${getLabels(locale)('builtWith', { stack })}`;
}
