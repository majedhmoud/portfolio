import { createTranslator } from 'next-intl';

import ar from '@/messages/ar.json';
import en from '@/messages/en.json';

export const locales = ['en', 'ar'] as const;
export type Locale = (typeof locales)[number];

export const siteUrl = 'https://majedhmoud.site';
export const profiles = {
  github: 'https://github.com/majedhmoud',
  linkedin: 'https://www.linkedin.com/in/majedhmoud/',
};
export const cvPath = '/majed-hmoud-cv.pdf';

export const skills = {
  backend: ['Django', 'Django REST Framework', 'NestJS', 'Node.js', 'Express', 'REST APIs', 'JWT'],
  frontendMobile: ['Flutter', 'React', 'React Native', 'Next.js', 'Expo'],
  databases: ['PostgreSQL', 'MySQL', 'MongoDB', 'Prisma'],
  tools: ['Git', 'GitHub', 'Docker Compose', 'n8n'],
  languages: ['Python', 'JavaScript', 'TypeScript', 'Dart', 'C++'],
} as const;
export type SkillGroup = keyof typeof skills;
export const skillGroups = Object.keys(skills) as SkillGroup[];

export const projects = {
  'akf-tender-supplier-management': {
    repository: 'https://github.com/majedhmoud/b4f-akf-tender-supplier-management',
    documentation:
      'https://github.com/majedhmoud/b4f-akf-tender-supplier-management/blob/main/docs/05_ARCHITECTURE/ADR/0004_TECHNOLOGY_STACK.md',
    technologies: ['NestJS', 'Prisma', 'PostgreSQL', 'Next.js', 'Expo'],
    diagram: ['Next.js', 'NestJS', 'PostgreSQL', 'Expo'],
    // First and last commit dates in the repository.
    dates: { start: '2026-11-22', end: '2026-11-24' },
    demo: 'https://github.com/majedhmoud/b4f-akf-tender-supplier-management',
    award: 'firstPlace',
  },
  'nibrass-hub': {
    repository: 'https://github.com/majedhmoud/nibrass-hub-full',
    documentation:
      'https://github.com/majedhmoud/nibrass-hub-full/blob/main/docs/05-business-rules.md',
    technologies: ['Django REST Framework', 'PostgreSQL', 'Flutter', 'Docker Compose', 'n8n'],
    diagram: ['Flutter', 'Django', 'PostgreSQL', 'n8n'],
    dates: { start: '2026-08-18', end: '2026-08-23' },
    demo: 'https://github.com/majedhmoud/nibrass-hub-full',
    award: null,
  },
  'mini-project-01-team-2': {
    repository: 'https://github.com/majedhmoud/mini-project-01-team-2',
    documentation:
      'https://github.com/majedhmoud/mini-project-01-team-2/blob/main/docs/team/requirements.md',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express'],
    diagram: null,
    dates: { start: '2026-10-01', end: '2026-10-06' },
    demo: 'https://github.com/majedhmoud/mini-project-01-team-2',
    award: null,
  },
} as const;

export type ProjectSlug = keyof typeof projects;

type ProjectLinks = { demo: string | null };

export function projectDemo(slug: ProjectSlug) {
  return (projects[slug] as ProjectLinks).demo;
}

// Formats a project's dates as a month, or a month range when it spans months.
export function projectDates(locale: Locale, slug: ProjectSlug) {
  const format = new Intl.DateTimeFormat(locale === 'ar' ? 'ar-u-nu-latn' : 'en', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const { start, end } = projects[slug].dates;
  return format.formatRange(new Date(start), new Date(end));
}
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
