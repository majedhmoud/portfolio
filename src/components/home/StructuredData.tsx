import { contactLinks } from '@/components/layout/ContactLinks';
import { getCopy, homePath, profiles, siteUrl, skillGroups, skills } from '@/lib/portfolio';
import type { Locale } from '@/lib/portfolio';

// Schema.org description of the portfolio owner for search engines, built only from content
// already shown on the site. Rendered as JSON-LD per the Next.js guide; `<` is escaped so the
// payload cannot close the script tag.
export function StructuredData({ locale }: { locale: Locale }) {
  const { profile } = getCopy(locale);
  const url = new URL(homePath(locale), siteUrl).href;

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: profile.name,
        jobTitle: profile.title,
        description: profile.metaDescription,
        url,
        image: new URL('/images/majed-hmoud-avatar.webp', siteUrl).href,
        email: contactLinks.email.href.replace('mailto:', ''),
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Damascus',
          addressCountry: 'SY',
        },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Kalamoon' },
        knowsAbout: skillGroups.flatMap((group) => skills[group]),
        sameAs: [profiles.github, profiles.linkedin],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: profile.name,
        url,
        inLanguage: locale,
        author: { '@id': `${siteUrl}/#person` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }}
    />
  );
}
