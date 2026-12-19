import { getCopy, homePath, profiles, siteUrl } from '@/lib/portfolio';
import type { Locale } from '@/lib/portfolio';

// Schema.org nodes describing the site owner, built only from content shown on the site.
export const personId = `${siteUrl}/#person`;

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).href;
}

export function personNode(locale: Locale) {
  const { profile, skillBooks } = getCopy(locale);
  return {
    '@type': 'Person',
    '@id': personId,
    name: profile.name,
    jobTitle: profile.title,
    description: profile.metaDescription,
    url: absoluteUrl(homePath(locale)),
    image: absoluteUrl('/images/majed-hmoud-avatar.webp'),
    email: profiles.email,
    address: { '@type': 'PostalAddress', addressLocality: 'Damascus', addressCountry: 'SY' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Kalamoon' },
    knowsAbout: Object.values(skillBooks).flatMap(({ topics }) => topics),
    sameAs: [profiles.github, profiles.linkedin],
  };
}

// `<` is escaped so a value can never close the script tag (Next.js JSON-LD guide).
export function jsonLd(graph: object[]) {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(
    /</g,
    '\\u003c',
  );
}
