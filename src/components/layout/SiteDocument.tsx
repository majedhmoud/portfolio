import type { ReactNode } from 'react';
import { preconnect, preinit } from 'react-dom';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';

import { getLabels } from '@/lib/portfolio';
import type { Locale } from '@/lib/portfolio';
import { themeBootstrap } from '@/lib/theme';

import { InlineScript } from './InlineScript';

import '@/app/globals.css';

const voiceStylesheet =
  'https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,wght@0,300..800;1,300..800&display=swap';

export function SiteDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  if (locale === 'en') {
    preconnect('https://fonts.gstatic.com', { crossOrigin: 'anonymous' });
    preinit(voiceStylesheet, { as: 'style' });
  }

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>
        <InlineScript html={themeBootstrap} />
        <a className="skip-link" href="#main">
          {getLabels(locale)('skip')}
        </a>
        {children}
      </body>
    </html>
  );
}
