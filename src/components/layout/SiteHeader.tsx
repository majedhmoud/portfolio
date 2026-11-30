import Link from 'next/link';

import { getCopy, getLabels, homePath, projectPath } from '@/lib/portfolio';
import type { Locale, ProjectSlug } from '@/lib/portfolio';

import { MobileNavigation } from './MobileNavigation';
import { ThemePicker } from './ThemePicker';

export function SiteHeader({ locale, project }: { locale: Locale; project?: ProjectSlug }) {
  const t = getLabels(locale);
  const { profile } = getCopy(locale);
  const home = homePath(locale);
  const otherLocale = locale === 'en' ? 'ar' : 'en';
  const alternatePath = project ? projectPath(otherLocale, project) : homePath(otherLocale);
  const links = (['work', 'about', 'experience', 'skills'] as const).map((section) => ({
    href: project ? `${home}#${section}` : `#${section}`,
    label: t(section),
  }));

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand" href={home}>
          <span className="brand-mark" aria-hidden="true" dir="ltr">
            MH
          </span>
          <span>{profile.name}</span>
        </Link>
        <nav className="desktop-nav" aria-label={t('navigation')}>
          {links.map(({ href, label }) => (
            <Link href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link
            className="language-link"
            href={alternatePath}
            lang={otherLocale}
            hrefLang={otherLocale}
            dir={otherLocale === 'ar' ? 'rtl' : 'ltr'}
          >
            {otherLocale === 'ar' ? 'العربية' : 'English'}
          </Link>
          <ThemePicker
            label={t('theme')}
            options={{ light: t('themeLight'), dark: t('themeDark'), system: t('themeSystem') }}
          />
          <MobileNavigation label={t('menu')} navigationLabel={t('navigation')} links={links} />
        </div>
      </div>
    </header>
  );
}
