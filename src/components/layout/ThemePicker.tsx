'use client';

import { useEffect, useRef } from 'react';

import { isTheme, lightSchemeQuery, themeOptions, themeStorageKey } from '@/lib/theme';
import type { Theme } from '@/lib/theme';

function applyTheme(theme: Theme, prefersLight: boolean) {
  document.documentElement.dataset.theme =
    theme === 'system' ? (prefersLight ? 'light' : 'dark') : theme;
}

export function ThemePicker({ label, options }: { label: string; options: Record<Theme, string> }) {
  const select = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const control = select.current;
    if (!control) return;

    const system = window.matchMedia(lightSchemeQuery);

    function applySavedTheme(value: string | null) {
      const theme = isTheme(value) ? value : 'system';
      if (control) control.value = theme;
      applyTheme(theme, system.matches);
    }

    try {
      applySavedTheme(window.localStorage.getItem(themeStorageKey));
    } catch {
      applySavedTheme(null);
    }

    function onSchemeChange(event: MediaQueryListEvent) {
      if (control?.value === 'system') applyTheme('system', event.matches);
    }

    function onStorage(event: StorageEvent) {
      if (event.key === themeStorageKey || event.key === null) applySavedTheme(event.newValue);
    }

    system.addEventListener('change', onSchemeChange);
    window.addEventListener('storage', onStorage);

    return () => {
      system.removeEventListener('change', onSchemeChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  return (
    <label className="theme-picker">
      <span className="theme-icon" aria-hidden="true" />
      <select
        aria-label={label}
        ref={select}
        defaultValue="system"
        onChange={(event) => {
          const theme = event.currentTarget.value;
          if (!isTheme(theme)) return;
          applyTheme(theme, window.matchMedia(lightSchemeQuery).matches);

          try {
            window.localStorage.setItem(themeStorageKey, theme);
          } catch {
            // The selected theme still applies if storage is unavailable.
          }
        }}
      >
        {themeOptions.map((theme) => (
          <option key={theme} value={theme}>
            {options[theme]}
          </option>
        ))}
      </select>
      <span className="theme-chevron" aria-hidden="true" />
    </label>
  );
}
