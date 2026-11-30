import Link from 'next/link';

import { getCopy, getLabels, homePath, profiles } from '@/lib/portfolio';
import type { Locale } from '@/lib/portfolio';

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getLabels(locale);
  const { profile } = getCopy(locale);

  return (
    <footer className="site-footer" id="contact">
      <div className="shell">
        <div className="footer-contact">
          <div>
            <h2>{profile.contactHeading}</h2>
            <p>{profile.contactIntro}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a className="button button-primary" href={profiles.linkedin}>
              {t('linkedin')}
            </a>
            <a className="button button-secondary" href={profiles.github}>
              {t('github')}
            </a>
          </div>
        </div>
        <div className="footer-base">
          <p>{t('copyright', { year: new Date().getUTCFullYear(), name: profile.name })}</p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label={t('contact')}>
            <Link href={`${homePath(locale)}#work`}>{t('work')}</Link>
            <Link href={`${homePath(locale)}#education`}>{t('education')}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
