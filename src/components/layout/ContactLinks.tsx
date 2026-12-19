import { cvPath, getLabels, profiles } from '@/lib/portfolio';
import type { Locale } from '@/lib/portfolio';
import type { CSSProperties } from 'react';

import { ContactCarousel } from './ContactCarousel';

export const contactLinks = {
  email: {
    href: `mailto:${profiles.email}`,
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
  },
  downloadCv: {
    href: cvPath,
    icon: (
      <>
        <path d="M12 3v12m-5-5 5 5 5-5" />
        <path d="M4 15v4h16v-4" />
      </>
    ),
  },
  linkedin: {
    href: profiles.linkedin,
    icon: (
      <>
        <circle cx="5" cy="5" r="1" />
        <path d="M5 10v9m5 0v-9m0 4a4 4 0 1 1 8 0v5" />
      </>
    ),
  },
  github: {
    href: profiles.github,
    icon: (
      <path
        fill="currentColor"
        stroke="none"
        d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.6 9.6 0 0 1 12 6.82c.85 0 1.71.11 2.51.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
      />
    ),
  },
  instagram: {
    href: 'https://instagram.com/majedhmoud',
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".75" fill="currentColor" stroke="none" />
      </>
    ),
  },
  facebook: {
    href: 'https://www.facebook.com/majedhmoud',
    icon: <path d="M14 21v-8h3l.5-4H14V7c0-1.1.7-2 2-2h2V2h-3a5 5 0 0 0-5 5v2H7v4h3v8" />,
  },
  telegram: {
    href: 'https://t.me/majedhmoud',
    icon: (
      <>
        <path d="m3 10 18-7-4 18-6-5-3 3v-6l-5-3Z" />
        <path d="m8 13 9-6-6 9" />
      </>
    ),
  },
  whatsapp: {
    href: 'https://wa.me/963991428514',
    icon: (
      <>
        <path d="M20 17a9 9 0 1 0-16-1l-1 5 5-1a9 9 0 0 0 12-3Z" />
        <path d="m8 8 1-1 2 3-1 1c1 2 2 3 4 3l1-1 3 2-1 1c-3 3-12-6-9-8Z" />
      </>
    ),
  },
};
export type ContactLinkName = keyof typeof contactLinks;

export function ContactIcon({ name }: { name: ContactLinkName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {contactLinks[name].icon}
    </svg>
  );
}

export function ContactLinks({ locale }: { locale: Locale }) {
  const t = getLabels(locale);
  const cards = Object.keys(contactLinks) as ContactLinkName[];

  return (
    <ContactCarousel cardCount={cards.length}>
      <ul className="contact-links">
        {cards.map((label, index) => {
          const { href } = contactLinks[label];
          const external = href.startsWith('https://');
          return (
            <li
              key={label}
              data-contact-position={index}
              style={
                { '--contact-card-angle': `${(index * 360) / cards.length}deg` } as CSSProperties
              }
            >
              <a
                className="contact-link"
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                download={label === 'downloadCv' || undefined}
                draggable={false}
              >
                <ContactIcon name={label} />
                <span>{t(label)}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </ContactCarousel>
  );
}
