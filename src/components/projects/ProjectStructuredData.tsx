import { JsonLd } from '@/components/layout/JsonLd';
import { getCopy, getLabels, homePath, projectPath, projects } from '@/lib/portfolio';
import type { Locale, ProjectSlug } from '@/lib/portfolio';
import { absoluteUrl, personId, personNode } from '@/lib/structuredData';

// A case study describes a code project in a public repository, with a breadcrumb back home.
export function ProjectStructuredData({ locale, slug }: { locale: Locale; slug: ProjectSlug }) {
  const { profile, projects: copy } = getCopy(locale);
  const t = getLabels(locale);
  const project = copy[slug];
  const { repository, technologies, dates } = projects[slug];
  const url = absoluteUrl(projectPath(locale, slug));

  return (
    <JsonLd
      graph={[
        {
          '@type': 'SoftwareSourceCode',
          '@id': `${url}#project`,
          name: project.name,
          description: project.summary,
          url,
          codeRepository: repository,
          keywords: technologies.join(', '),
          dateCreated: dates.start,
          inLanguage: locale,
          author: { '@id': personId },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: profile.name,
              item: absoluteUrl(homePath(locale)),
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: t('work'),
              item: absoluteUrl(`${homePath(locale)}#work`),
            },
            { '@type': 'ListItem', position: 3, name: project.name, item: url },
          ],
        },
        personNode(locale),
      ]}
    />
  );
}
