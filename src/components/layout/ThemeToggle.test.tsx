import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { themeBootstrap, themeStorageKey } from '@/lib/theme';

import { ThemeToggle } from './ThemeToggle';

beforeEach(() => {
  const stored = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => stored.get(key) ?? null,
    setItem: (key: string, value: string) => stored.set(key, value),
  });
});

afterEach(() => {
  cleanup();
  delete document.documentElement.dataset.theme;
  vi.unstubAllGlobals();
});

describe('Theme preference', () => {
  it('sets the saved theme before React mounts', () => {
    window.localStorage.setItem(themeStorageKey, 'light');
    window.eval(themeBootstrap);

    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('restores the saved option and persists changes in both directions', () => {
    window.localStorage.setItem(themeStorageKey, 'light');
    render(<ThemeToggle label="Dark mode" />);

    const toggle = screen.getByRole<HTMLInputElement>('switch', { name: 'Dark mode' });
    expect(toggle.checked).toBe(false);
    expect(document.documentElement.dataset.theme).toBe('light');

    fireEvent.click(toggle);
    expect(toggle.checked).toBe(true);
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(window.localStorage.getItem(themeStorageKey)).toBe('dark');

    fireEvent.click(toggle);
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(window.localStorage.getItem(themeStorageKey)).toBe('light');
  });

  it('defaults to dark for a legacy system preference', () => {
    window.localStorage.setItem(themeStorageKey, 'system');
    window.eval(themeBootstrap);
    render(<ThemeToggle label="Dark mode" />);

    expect(screen.getByRole<HTMLInputElement>('switch').checked).toBe(true);
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});
