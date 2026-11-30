import { createTranslator } from 'next-intl';

import ar from '@/messages/ar.json';
import en from '@/messages/en.json';

export const locales = ['en', 'ar'] as const;
export type Locale = (typeof locales)[number];

export const siteUrl = 'https://majedhmoud.site';
export const profiles = {
  github: 'https://github.com/majedhmoud',
  linkedin: 'https://www.linkedin.com/in/majedhmoud/',
  linkedInPost:
    'https://www.linkedin.com/posts/majedhmoud_gew-startupsyria-bytes4future-ugcPost-7524842943707324418-2GtS/',
};

export const projects = {
  'akf-tender-supplier-management': {
    repository: 'https://github.com/majedhmoud/b4f-akf-tender-supplier-management',
    documentation:
      'https://github.com/majedhmoud/b4f-akf-tender-supplier-management/blob/main/docs/05_ARCHITECTURE/ADR/0004_TECHNOLOGY_STACK.md',
    technologies: ['NestJS', 'Prisma', 'PostgreSQL', 'Next.js', 'Expo'],
    diagram: ['Next.js', 'NestJS', 'PostgreSQL', 'Expo'],
  },
  'nibrass-hub': {
    repository: 'https://github.com/majedhmoud/nibrass-hub-full',
    documentation:
      'https://github.com/majedhmoud/nibrass-hub-full/blob/main/docs/05-business-rules.md',
    technologies: ['Django REST Framework', 'PostgreSQL', 'Flutter', 'Docker Compose', 'n8n'],
    diagram: ['Flutter', 'Django', 'PostgreSQL', 'n8n'],
  },
  'mini-project-01-team-2': {
    repository: 'https://github.com/majedhmoud/mini-project-01-team-2',
    documentation:
      'https://github.com/majedhmoud/mini-project-01-team-2/blob/main/docs/team/requirements.md',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express'],
    diagram: null,
  },
} as const;

export type ProjectSlug = keyof typeof projects;
export const projectSlugs = Object.keys(projects) as ProjectSlug[];

const messages = { en, ar } satisfies Record<Locale, typeof en>;

export function isLocale(locale: string): locale is Locale {
  return (locales as readonly string[]).includes(locale);
}

export function isProjectSlug(slug: string): slug is ProjectSlug {
  return Object.hasOwn(projects, slug);
}

export function homePath(locale: Locale) {
  return `/${locale}/`;
}

export function projectPath(locale: Locale, slug: ProjectSlug) {
  return `${homePath(locale)}projects/${slug}/`;
}

export function getCopy(locale: Locale) {
  return messages[locale];
}

export function getLabels(locale: Locale) {
  return createTranslator({ locale, messages: messages[locale].interface });
}
