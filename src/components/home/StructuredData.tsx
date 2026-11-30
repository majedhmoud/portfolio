import { JsonLd } from '@/components/layout/JsonLd';
import { getCopy, homePath, siteUrl } from '@/lib/portfolio';
import type { Locale } from '@/lib/portfolio';
import { absoluteUrl, personId, personNode } from '@/lib/structuredData';

// The home page is a profile of one person, which Google reads as ProfilePage structured data.
export function StructuredData({ locale }: { locale: Locale }) {
  const { profile } = getCopy(locale);
  const url = absoluteUrl(homePath(locale));

  return (
    <JsonLd
      graph={[
        {
          '@type': 'ProfilePage',
          '@id': `${url}#profile`,
          url,
          name: profile.seoTitle,
          inLanguage: locale,
          mainEntity: { '@id': personId },
          isPartOf: { '@id': `${siteUrl}/#website` },
        },
        personNode(locale),
        {
          '@type': 'WebSite',
          '@id': `${siteUrl}/#website`,
          name: profile.name,
          url,
          inLanguage: locale,
          author: { '@id': personId },
        },
      ]}
    />
  );
}
