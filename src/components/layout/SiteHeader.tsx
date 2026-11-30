import Image from 'next/image';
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
  const links = (['work', 'notes', 'about'] as const)
    .map((section) => ({
      href: project ? `${home}#${section}` : `#${section}`,
      label: t(section),
    }))
    .concat({ href: '#contact', label: t('getInTouch') });

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand" href={home}>
          <Image className="brand-mark" src="/icon.svg" width={40} height={40} alt="" />
          <span>{profile.name}</span>
        </Link>
        <nav className="desktop-nav" aria-label={t('navigation')}>
          {links.map(({ href, label }) => (
            <Link
              className={href === '#contact' ? 'header-contact' : undefined}
              href={href}
              key={href}
            >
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
          <ThemeToggle label={t('theme')} />
          <MobileNavigation label={t('menu')} navigationLabel={t('navigation')} links={links} />
        </div>
      </div>
    </header>
  );
}
