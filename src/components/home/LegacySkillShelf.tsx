import { InlineScript } from '@/components/layout/InlineScript';

// Run before hydration on browsers that cannot use the current bookshelf client.
const legacySkillShelfScript = `
  (function () {
    if (window.CSS && CSS.supports('width', '1cqi')) return;

    var root = document.documentElement;
    if (root.hasAttribute('data-legacy-skill-shelf')) return;
    root.setAttribute('data-legacy-skill-shelf', '');

    function setBookOpen(book, open) {
      var shelf = book.closest('.skill-shelf-books');
      var spine = book.querySelector('.skill-book-spine');
      var cover = book.querySelector('.skill-book-cover');
      book.toggleAttribute('data-open', open);
      shelf.toggleAttribute('data-book-open', open);
      spine.setAttribute('aria-expanded', String(open));
      cover.setAttribute('aria-hidden', String(!open));
      cover.toggleAttribute('inert', !open);
    }

    document.addEventListener('click', function (event) {
      var target = event.target;
      if (!(target instanceof Element)) return;

      var spine = target.closest('.skill-shelf-books .skill-book-spine');
      var current = document.querySelector('.skill-shelf-books .skill-book[data-open]');
      if (current) setBookOpen(current, false);
      if (!spine) return;

      var book = spine.closest('.skill-book');
      if (!book) return;

      // Keep the fallback and a partially hydrated React client from double-toggling.
      event.stopPropagation();
      if (book !== current) setBookOpen(book, true);
    }, true);

    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;
      var current = document.querySelector('.skill-shelf-books .skill-book[data-open]');
      if (current) setBookOpen(current, false);
    });
  })();
`;

export function LegacySkillShelf() {
  return <InlineScript html={legacySkillShelfScript} />;
}
