'use client';

import type { PointerEvent, ReactNode } from 'react';

function resetTilt({ currentTarget }: PointerEvent<HTMLDivElement>) {
  delete currentTarget.dataset.tilting;
  currentTarget.style.removeProperty('--print-x');
  currentTarget.style.removeProperty('--print-y');
}

function updateTilt(event: PointerEvent<HTMLDivElement>) {
  const { currentTarget, pointerType, clientX, clientY } = event;
  if (pointerType !== 'mouse') {
    resetTilt(event);
    return;
  }

  const bounds = currentTarget.getBoundingClientRect();
  const x = Math.max(-1, Math.min(1, (2 * (clientX - bounds.left)) / bounds.width - 1));
  const y = Math.max(-1, Math.min(1, (2 * (clientY - bounds.top)) / bounds.height - 1));

  currentTarget.style.setProperty('--print-x', x.toFixed(2));
  currentTarget.style.setProperty('--print-y', y.toFixed(2));
  currentTarget.dataset.tilting = '';
}

export function MountedPrint({ children }: { children: ReactNode }) {
  return (
    <div
      className="mounted-print"
      onPointerMove={updateTilt}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
    >
      {children}
    </div>
  );
}
