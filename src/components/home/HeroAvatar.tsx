import Image from 'next/image';

import { ContactIcon, contactLinks } from '@/components/layout/ContactLinks';
import type { ContactLinkName } from '@/components/layout/ContactLinks';
import { getLabels } from '@/lib/portfolio';
import type { Locale } from '@/lib/portfolio';

// Two links fan out on each side of the photo, inner pair first.
const fanLinks: ContactLinkName[] = ['github', 'linkedin', 'email', 'whatsapp'];

export function HeroAvatar({ locale, alt }: { locale: Locale; alt: string }) {
  const t = getLabels(locale);

  return (
    <div className="hero-avatar">
      <div className="hero-avatar-photo">
        <Image src="/images/majed-hmoud-avatar.webp" alt={alt} width={372} height={491} priority />
      </div>
      <ul className="hero-avatar-links">
        {fanLinks.map((name) => {
          const { href } = contactLinks[name];
          const external = href.startsWith('https://');
          return (
            <li key={name}>
              <a
                className="fan-link"
                href={href}
                aria-label={t(name)}
                title={t(name)}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
              >
                <ContactIcon name={name} />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
