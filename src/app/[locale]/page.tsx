import { notFound } from 'next/navigation';

import { HomePage } from '@/components/home/HomePage';
import { portfolioMetadata } from '@/lib/metadata';
import { isLocale } from '@/lib/portfolio';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return portfolioMetadata(locale);
}

export default async function LocalizedHome({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <HomePage locale={locale} />;
}
