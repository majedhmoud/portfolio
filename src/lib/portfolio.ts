import { createTranslator } from 'next-intl';

import ar from '@/messages/ar.json';
import en from '@/messages/en.json';

export const locales = ['en', 'ar'] as const;
export type Locale = (typeof locales)[number];

export const siteUrl = 'https://majedhmoud.site';
export const profiles = {
  github: 'https://github.com/majedhmoud',
  linkedin: 'https://www.linkedin.com/in/majedhmoud/',
  certifications: 'https://www.linkedin.com/in/majedhmoud/details/certifications/',
};

export const projects = {
  'nibrass-hub': {
    repository: 'https://github.com/majedhmoud/nibrass-hub-full',
    technologies: ['Django REST Framework', 'PostgreSQL', 'Flutter', 'Docker Compose', 'n8n'],
    diagram: ['Flutter', 'Django', 'PostgreSQL', 'n8n'],
  },
  'akf-tender-supplier-management': {
    repository: 'https://github.com/majedhmoud/b4f-akf-tender-supplier-management',
    technologies: ['NestJS', 'Prisma', 'PostgreSQL', 'Next.js', 'Expo'],
    diagram: ['Next.js', 'NestJS', 'PostgreSQL', 'Expo'],
  },
} as const;

export type ProjectSlug = keyof typeof projects;
export const projectSlugs = Object.keys(projects) as ProjectSlug[];

export const skills = {
  frontend: ['React', 'Next.js', 'Flutter', 'React Native', 'Expo'],
  backend: ['Django', 'Django REST Framework', 'Node.js', 'Express', 'NestJS', 'JWT'],
  data: ['PostgreSQL', 'MongoDB', 'MySQL', 'Prisma', 'Git', 'Docker Compose', 'n8n', 'KoboToolbox'],
  foundations: ['Python', 'JavaScript', 'Dart', 'C++'],
} as const;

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
