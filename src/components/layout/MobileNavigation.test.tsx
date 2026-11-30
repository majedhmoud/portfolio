// The mobile disclosure closes after navigation and returns focus on Escape.
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { MobileNavigation } from './MobileNavigation';

afterEach(cleanup);

function renderMenu() {
  render(
    <MobileNavigation
      label="Menu"
      navigationLabel="Main navigation"
      links={[{ href: '#work', label: 'Projects' }]}
    />,
  );
  const summary = screen.getByText('Menu').closest('summary')!;
  const details = summary.closest('details')!;
  details.open = true;
  return { details, summary };
}

describe('Mobile navigation', () => {
  it('closes the disclosure when a section link is selected', () => {
    const { details } = renderMenu();
    fireEvent.click(screen.getByRole('link', { name: 'Projects' }));
    expect(details.open).toBe(false);
  });

  it('returns focus to the disclosure control on Escape', () => {
    const { details, summary } = renderMenu();
    const link = screen.getByRole('link', { name: 'Projects' });
    link.focus();
    fireEvent.keyDown(link, { key: 'Escape' });
    expect(details.open).toBe(false);
    expect(document.activeElement).toBe(summary);
  });
});
