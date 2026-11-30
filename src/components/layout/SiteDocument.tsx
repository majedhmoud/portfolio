import type { ReactNode } from 'react';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';

import { getLabels } from '@/lib/portfolio';
import type { Locale } from '@/lib/portfolio';
import { themeBootstrap } from '@/lib/theme';

import '@/app/globals.css';

export function SiteDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html
      lang={locale}
      suppressHydrationWarning
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        <a className="skip-link" href="#main">
          {getLabels(locale)('skip')}
        </a>
        {children}
      </body>
    </html>
  );
}
