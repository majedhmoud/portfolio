'use client';

import { useEffect, useRef } from 'react';

import { resolveTheme, themeStorageKey } from '@/lib/theme';

export function ThemeToggle({ label }: { label: string }) {
  const toggle = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const control = toggle.current;
    if (!control) return;

    function applySavedTheme(value: string | null) {
      const theme = resolveTheme(value);
      document.documentElement.dataset.theme = theme;
      if (control) control.checked = theme === 'dark';
    }

    try {
      applySavedTheme(window.localStorage.getItem(themeStorageKey));
    } catch {
      applySavedTheme(null);
    }

    function onStorage(event: StorageEvent) {
      if (event.key === themeStorageKey || event.key === null) applySavedTheme(event.newValue);
    }

    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return (
    <label className="theme-toggle">
      <input
        type="checkbox"
        role="switch"
        aria-label={label}
        defaultChecked
        ref={toggle}
        onChange={(event) => {
          const theme = event.currentTarget.checked ? 'dark' : 'light';
          document.documentElement.dataset.theme = theme;
          try {
            window.localStorage.setItem(themeStorageKey, theme);
          } catch {
            // The selected theme still applies if storage is unavailable.
          }
        }}
      />
      <span className="theme-track" aria-hidden="true">
        <span className="theme-thumb">
          <svg
            className="theme-sun"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
          </svg>
          <svg
            className="theme-moon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          >
            <path d="M20.8 15.6A9 9 0 0 1 8.4 3.2a9 9 0 1 0 12.4 12.4Z" />
          </svg>
        </span>
      </span>
    </label>
  );
}
