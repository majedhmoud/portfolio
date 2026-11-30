import Link from 'next/link';

import { getCopy, getLabels, homePath } from '@/lib/portfolio';
import type { Locale } from '@/lib/portfolio';

import { ContactLinks } from './ContactLinks';

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getLabels(locale);
  const { profile } = getCopy(locale);

  return (
    <footer className="site-footer" id="contact">
      <div className="shell">
        <div className="footer-contact" data-reveal="">
          <div>
            <h2>{profile.contactHeading}</h2>
            <p>{profile.contactIntro}</p>
          </div>
          <ContactLinks locale={locale} />
        </div>
        <div className="footer-base">
          <p>{t('copyright', { year: new Date().getUTCFullYear(), name: profile.name })}</p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label={t('contact')}>
            <Link href={`${homePath(locale)}#skills`}>{t('skills')}</Link>
            <Link href={`${homePath(locale)}#about`}>{t('about')}</Link>
            <Link href={`${homePath(locale)}#work`}>{t('work')}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
