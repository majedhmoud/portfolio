export const themeOptions = ['light', 'dark', 'system'] as const;
export type Theme = (typeof themeOptions)[number];

export const themeStorageKey = 'portfolio-theme';
export const lightSchemeQuery = '(prefers-color-scheme: light)';

export function isTheme(value: string | null): value is Theme {
  return value === 'light' || value === 'dark' || value === 'system';
}

// Resolve the saved or system theme before the stylesheet paints.
export const themeBootstrap = `(() => {
  let saved;
  try { saved = window.localStorage.getItem(${JSON.stringify(themeStorageKey)}); } catch {}
  document.documentElement.dataset.theme =
    saved === 'light' || saved === 'dark'
      ? saved
      : window.matchMedia(${JSON.stringify(lightSchemeQuery)}).matches ? 'light' : 'dark';
})();`;
