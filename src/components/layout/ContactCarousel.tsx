'use client';

import { useEffect, useRef } from 'react';
import type { FocusEvent, MouseEvent, PointerEvent, ReactNode } from 'react';

type Drag = {
  pointerId: number;
  startX: number;
  lastX: number;
  lastTime: number;
  directionX: number;
  moved: boolean;
};

const glideSpeed = 0.011;
const dragSpeed = 0.29;

export function ContactCarousel({
  children,
  cardCount,
}: {
  children: ReactNode;
  cardCount: number;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const suppressClick = useRef(false);
  const motion = useRef({
    angle: 0,
    velocity: 0,
    inlineDirection: 1,
    glideDirection: -1,
    focused: false,
  });
  const step = 360 / cardCount;

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const movement = motion.current;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let previousTime = 0;
    let visible = false;

    const draw = (time: number) => {
      const elapsed = previousTime ? Math.min(time - previousTime, 40) : 0;
      previousTime = time;
      if (visible && !drag.current) {
        const speed = movement.focused ? 0 : movement.glideDirection * glideSpeed;
        movement.angle = (movement.angle + movement.velocity * elapsed) % 360;
        movement.velocity += (speed - movement.velocity) * (1 - Math.exp(-elapsed / 200));
        viewport.style.setProperty('--contact-rotation', `${movement.angle}deg`);
      }
      frame = requestAnimationFrame(draw);
    };

    const syncPreference = () => {
      cancelAnimationFrame(frame);
      previousTime = 0;
      viewport.toggleAttribute('data-ring', !preference.matches);
      if (!preference.matches) {
        viewport.scrollLeft = 0;
        frame = requestAnimationFrame(draw);
      }
    };

    movement.inlineDirection = getComputedStyle(viewport).direction === 'rtl' ? -1 : 1;
    movement.glideDirection = -movement.inlineDirection;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(viewport);
    preference.addEventListener('change', syncPreference);
    syncPreference();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      preference.removeEventListener('change', syncPreference);
      viewport.removeAttribute('data-ring');
    };
  }, []);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    suppressClick.current = false;
    if (!event.isPrimary || event.button !== 0 || !event.currentTarget.hasAttribute('data-ring')) {
      return;
    }

    motion.current.velocity = 0;
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      directionX: event.clientX,
      moved: false,
    };
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const { currentTarget, pointerId, clientX, timeStamp } = event;
    const active = drag.current;
    if (active?.pointerId !== pointerId) return;

    if (!active.moved) {
      if (Math.abs(clientX - active.startX) < 6) return;
      active.moved = true;
      motion.current.focused = false;
      currentTarget.dataset.dragging = '';
      currentTarget.setPointerCapture(pointerId);
    }

    const change = (clientX - active.lastX) * dragSpeed;
    if (change === 0) return;

    const elapsed = Math.max(timeStamp - active.lastTime, 12);
    const movement = motion.current;
    const directionDelta = clientX - active.directionX;
    if (Math.abs(directionDelta) >= 6) {
      movement.glideDirection = Math.sign(directionDelta);
      active.directionX = clientX;
    }
    movement.angle += change;
    movement.velocity = Math.max(-0.48, Math.min(0.48, change / elapsed));
    active.lastX = clientX;
    active.lastTime = timeStamp;
    currentTarget.style.setProperty('--contact-rotation', `${movement.angle}deg`);
  }

  function endDrag({ currentTarget, pointerId, timeStamp, type }: PointerEvent<HTMLDivElement>) {
    const active = drag.current;
    if (active?.pointerId !== pointerId) return;
    const movement = motion.current;
    if (
      active.moved &&
      (type !== 'pointerup' ||
        timeStamp - active.lastTime > 100 ||
        Math.sign(movement.velocity) !== movement.glideDirection)
    ) {
      movement.velocity = movement.glideDirection * glideSpeed;
    }

    suppressClick.current = active.moved;
    drag.current = null;
    delete currentTarget.dataset.dragging;
  }

  function preventDragClick(event: MouseEvent<HTMLDivElement>) {
    if (!suppressClick.current || event.detail === 0) return;
    suppressClick.current = false;
    event.preventDefault();
    event.stopPropagation();
  }

  function focusCard({ currentTarget, target }: FocusEvent<HTMLDivElement>) {
    if (!currentTarget.hasAttribute('data-ring') || !target.matches(':focus-visible')) return;
    const position =
      target.closest<HTMLElement>('[data-contact-position]')?.dataset.contactPosition;
    if (position === undefined) return;

    const movement = motion.current;
    const front = -Number(position) * step * movement.inlineDirection;
    movement.angle = front + 360 * Math.round((movement.angle - front) / 360);
    movement.velocity = 0;
    movement.focused = true;
    currentTarget.style.setProperty('--contact-rotation', `${movement.angle}deg`);
  }

  return (
    <div className="contact-carousel">
      <div
        className="contact-carousel-viewport"
        ref={viewportRef}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerLeave={(event) => {
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) endDrag(event);
        }}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onClickCapture={preventDragClick}
        onFocusCapture={focusCard}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) motion.current.focused = false;
        }}
      >
        {children}
      </div>
    </div>
  );
}
