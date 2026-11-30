'use client';

import { useRef } from 'react';

export function MobileNavigation({
  label,
  navigationLabel,
  links,
}: {
  label: string;
  navigationLabel: string;
  links: { href: string; label: string }[];
}) {
  const menu = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);

  function close() {
    if (menu.current) {
      menu.current.open = false;
    }
  }

  return (
    <details
      className="mobile-menu"
      ref={menu}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menu.current?.open) {
          close();
          summary.current?.focus();
        }
      }}
    >
      <summary ref={summary}>
        <span className="menu-icon" aria-hidden="true" />
        <span className="mobile-menu-label">{label}</span>
      </summary>
      <nav aria-label={navigationLabel}>
        {links.map(({ href, label }) => (
          <a href={href} key={href} onClick={close} target="_blank">
            {label}
          </a>
        ))}
      </nav>
    </details>
  );
}
