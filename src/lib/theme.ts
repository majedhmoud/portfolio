export type Theme = 'light' | 'dark';

export const themeStorageKey = 'portfolio-theme';

export function resolveTheme(value: string | null): Theme {
  return value === 'light' ? 'light' : 'dark';
}

// Apply the saved theme before the first paint.
export const themeBootstrap = `(() => {
  let saved;
  try { saved = window.localStorage.getItem(${JSON.stringify(themeStorageKey)}); } catch {}
  document.documentElement.dataset.theme = saved === 'light' ? 'light' : 'dark';
})();`;
