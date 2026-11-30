import { notFound } from 'next/navigation';

import { ProjectPage } from '@/components/projects/ProjectPage';
import { portfolioMetadata } from '@/lib/metadata';
import { isLocale, isProjectSlug, projectSlugs } from '@/lib/portfolio';

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isProjectSlug(slug)) notFound();

  return portfolioMetadata(locale, slug);
}

export default async function CaseStudy({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isProjectSlug(slug)) notFound();

  return <ProjectPage locale={locale} slug={slug} />;
}
