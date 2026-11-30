import Link from 'next/link';

import { getCopy, getLabels, homePath, projectPath } from '@/lib/portfolio';
import type { Locale, ProjectSlug } from '@/lib/portfolio';

import { MobileNavigation } from './MobileNavigation';
import { ThemeToggle } from './ThemeToggle';

export function SiteHeader({ locale, project }: { locale: Locale; project?: ProjectSlug }) {
  const t = getLabels(locale);
  const { profile } = getCopy(locale);
  const home = homePath(locale);
  const otherLocale = locale === 'en' ? 'ar' : 'en';
  const alternatePath = project ? projectPath(otherLocale, project) : homePath(otherLocale);
  const links = (['skills', 'about', 'work'] as const)
    .map((section) => ({
      href: project ? `${home}#${section}` : `#${section}`,
      label: t(section),
    }))
    .concat({ href: '#contact', label: t('getInTouch') });

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand" href={home}>
          {profile.name}
        </Link>
        <nav className="desktop-nav" aria-label={t('navigation')}>
          {links.map(({ href, label }) => (
            <Link href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          {/* Codes read the same in both languages, so the switch stays left to right. The
              accessible name is the target language, written in that language. */}
          <Link
            className="language-link"
            href={alternatePath}
            hrefLang={otherLocale}
            lang={otherLocale}
            aria-label={otherLocale === 'ar' ? 'العربية' : 'English'}
            dir="ltr"
          >
            <span aria-current={locale === 'ar' ? 'true' : undefined}>AR</span>
            <span aria-hidden="true">/</span>
            <span aria-current={locale === 'en' ? 'true' : undefined}>EN</span>
          </Link>
          <ThemeToggle label={t('theme')} />
          <MobileNavigation label={t('menu')} navigationLabel={t('navigation')} links={links} />
        </div>
      </div>
    </header>
  );
}
