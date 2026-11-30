import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';

import { SiteDocument } from '@/components/layout/SiteDocument';
import { isLocale, locales } from '@/lib/portfolio';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <SiteDocument locale={locale}>{children}</SiteDocument>;
}
