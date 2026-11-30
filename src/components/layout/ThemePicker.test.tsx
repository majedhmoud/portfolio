// The theme selector restores saved preferences and follows the OS in system mode.
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { themeBootstrap, themeStorageKey } from '@/lib/theme';

import { ThemePicker } from './ThemePicker';

const labels = { light: 'Light', dark: 'Dark', system: 'System' };

function mockSystemTheme(prefersLight: boolean) {
  const media = Object.assign(new EventTarget(), { matches: prefersLight });
  vi.stubGlobal('matchMedia', () => media);

  return (matches: boolean) => {
    media.matches = matches;
    act(() => media.dispatchEvent(Object.assign(new Event('change'), { matches })));
  };
}

beforeEach(() => {
  mockSystemTheme(false);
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

  it('restores the saved option and persists an explicit selection', () => {
    window.localStorage.setItem(themeStorageKey, 'light');
    render(<ThemePicker label="Theme" options={labels} />);

    const picker = screen.getByRole<HTMLSelectElement>('combobox', { name: 'Theme' });
    expect(picker.value).toBe('light');
    expect(document.documentElement.dataset.theme).toBe('light');

    fireEvent.change(picker, { target: { value: 'dark' } });
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(window.localStorage.getItem(themeStorageKey)).toBe('dark');
  });

  it('follows system changes only in system mode', () => {
    const changeSystem = mockSystemTheme(false);
    render(<ThemePicker label="Theme" options={labels} />);
    const picker = screen.getByRole<HTMLSelectElement>('combobox', { name: 'Theme' });

    expect(document.documentElement.dataset.theme).toBe('dark');
    changeSystem(true);
    expect(document.documentElement.dataset.theme).toBe('light');

    fireEvent.change(picker, { target: { value: 'dark' } });
    changeSystem(false);
    changeSystem(true);
    expect(document.documentElement.dataset.theme).toBe('dark');

    fireEvent.change(picker, { target: { value: 'system' } });
    expect(document.documentElement.dataset.theme).toBe('light');
  });
});
