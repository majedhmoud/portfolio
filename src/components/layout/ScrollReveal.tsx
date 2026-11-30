'use client';

import { useEffect } from 'react';

// Hides only content that starts below the fold, so nothing visible on load flashes or shifts.
// Content stays visible without JavaScript and when the visitor prefers reduced motion.
export function ScrollReveal() {
  useEffect(() => {
    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        // Items that enter together (a row of cards, a group of skills) arrive in reading order,
        // a beat apart, instead of all at once.
        const entering = entries.filter((entry) => entry.isIntersecting);
        entering.forEach((entry, index) => {
          const target = entry.target as HTMLElement;
          target.style.setProperty('--reveal-delay', `${Math.min(index, 4) * 90}ms`);
          target.setAttribute('data-reveal', 'shown');
          observer.unobserve(target);
        });
      },
      { rootMargin: '0px 0px -6% 0px' },
    );

    for (const element of document.querySelectorAll('[data-reveal]')) {
      if (element.getBoundingClientRect().top <= window.innerHeight) continue;
      element.setAttribute('data-reveal', 'hidden');
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
