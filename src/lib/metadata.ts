import type { Metadata } from 'next';

import { getCopy, homePath, projectPath, siteUrl } from '@/lib/portfolio';
import type { Locale, ProjectSlug } from '@/lib/portfolio';

export function portfolioMetadata(locale: Locale, slug?: ProjectSlug): Metadata {
  const { profile, projects } = getCopy(locale);
  const path = (language: Locale) => (slug ? projectPath(language, slug) : homePath(language));
  const canonical = path(locale);
  const title = slug
    ? `${projects[slug].name} | ${profile.name}`
    : `${profile.name} | ${profile.title}`;
  const description = slug ? projects[slug].summary : profile.metaDescription;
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
