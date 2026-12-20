'use client';

import { useEffect, useRef, useState } from 'react';
import type { getCopy } from '@/lib/portfolio';

export function SkillShelf({ books }: { books: ReturnType<typeof getCopy>['skillBooks'] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const book = viewport?.querySelector<HTMLElement>('[data-open]');
    if (!selected || !viewport || !book) return;

    function revealOpenBook() {
      if (!book || !viewport) return;
      if (!book.hasAttribute('data-open') || window.matchMedia('(max-width: 660px)').matches)
        return;
      const bounds = book.getBoundingClientRect();
      const visible = viewport.getBoundingClientRect();
      const offset =
        bounds.left < visible.left
          ? bounds.left - visible.left - 8
          : Math.max(0, bounds.right - visible.right + 8);
      if (offset) viewport.scrollLeft += offset;
    }

    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(revealOpenBook);
    observer?.observe(book);

    function closeOutside(event: MouseEvent) {
      const spine = event.target instanceof Element && event.target.closest('.skill-book-spine');
      if (spine && viewport?.contains(spine)) return;
      setSelected(null);
    }

    document.addEventListener('click', closeOutside, true);
    return () => {
      observer?.disconnect();
      document.removeEventListener('click', closeOutside, true);
    };
  }, [selected]);

  return (
    <div
      className="skill-shelf-viewport"
      ref={viewportRef}
      tabIndex={0}
      role="region"
      aria-labelledby="skills-heading"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setSelected(null);
      }}
    >
      <ul className="skill-shelf-books" role="list" data-book-open={selected ? '' : undefined}>
        {Object.entries(books).map(([key, { title, topics }]) => {
          const open = selected === key;
          const panelId = `skill-book-${key}`;
          return (
            <li className="skill-book" key={key} role="listitem" data-open={open || undefined}>
              <button
                type="button"
                className="skill-book-spine"
                aria-label={title}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setSelected((previous) => (previous === key ? null : key))}
              >
                <span className="skill-book-title" dir="auto">
                  {title}
                </span>
              </button>
              <div className="skill-book-cover" id={panelId} aria-hidden={!open} inert={!open}>
                <div className="skill-book-page">
                  <p className="skill-book-cover-title">{title}</p>
                  <ul className="skill-book-topics" role="list">
                    {topics.map((topic) => (
                      <li key={topic} dir="auto">
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
