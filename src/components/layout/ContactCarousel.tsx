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
const initialMotion = {
  angle: 0,
  velocity: 0,
  inlineDirection: 1,
  glideDirection: -1,
  focused: false,
};

function createDrag(pointerId: number, clientX: number, timeStamp: number): Drag {
  return {
    pointerId,
    startX: clientX,
    lastX: clientX,
    lastTime: timeStamp,
    directionX: clientX,
    moved: false,
  };
}

function rotateRing(
  viewport: HTMLDivElement,
  active: Drag,
  movement: typeof initialMotion,
  clientX: number,
  timeStamp: number,
) {
  const change = (clientX - active.lastX) * dragSpeed;
  if (change === 0) return;

  const elapsed = Math.max(timeStamp - active.lastTime, 12);
  const directionDelta = clientX - active.directionX;
  if (Math.abs(directionDelta) >= 6) {
    movement.glideDirection = Math.sign(directionDelta);
    active.directionX = clientX;
  }
  movement.angle += change;
  movement.velocity = Math.max(-0.48, Math.min(0.48, change / elapsed));
  active.lastX = clientX;
  active.lastTime = timeStamp;
  viewport.style.setProperty('--contact-rotation', `${movement.angle}deg`);
}

function settleRing(
  active: Drag,
  movement: typeof initialMotion,
  timeStamp: number,
  released: boolean,
) {
  if (
    active.moved &&
    (!released ||
      timeStamp - active.lastTime > 100 ||
      Math.sign(movement.velocity) !== movement.glideDirection)
  ) {
    movement.velocity = movement.glideDirection * glideSpeed;
  }
}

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
  const motion = useRef({ ...initialMotion });
  const step = 360 / cardCount;

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const movement = motion.current;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let previousTime = 0;
    let visible = false;
    let touchStartY = 0;
    let touchId: number | null = null;

    function startTouch(event: TouchEvent) {
      if (!viewport?.hasAttribute('data-ring')) return;
      if (event.touches.length !== 1) {
        endTouch(event);
        return;
      }

      const touch = event.touches[0];
      suppressClick.current = false;
      movement.velocity = 0;
      touchId = touch.identifier;
      touchStartY = touch.clientY;
      drag.current = createDrag(touch.identifier, touch.clientX, event.timeStamp);
    }

    function moveTouch(event: TouchEvent) {
      const active = drag.current;
      if (!viewport || !active || touchId === null) return;
      const touch = Array.from(event.touches).find((point) => point.identifier === touchId);
      if (!touch) return;

      if (!active.moved) {
        const horizontal = Math.abs(touch.clientX - active.startX);
        const vertical = Math.abs(touch.clientY - touchStartY);
        if (vertical >= 6 && vertical >= horizontal) {
          endTouch(event);
          return;
        }
        if (horizontal < 6) return;
        active.moved = true;
        movement.focused = false;
        viewport.dataset.dragging = '';
      }

      if (event.cancelable) event.preventDefault();
      rotateRing(viewport, active, movement, touch.clientX, event.timeStamp);
    }

    function endTouch(event: TouchEvent) {
      const active = drag.current;
      if (!viewport || !active || touchId === null) return;
      settleRing(active, movement, event.timeStamp, event.type === 'touchend');
      suppressClick.current = active.moved;
      touchId = null;
      drag.current = null;
      delete viewport.dataset.dragging;
    }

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
    viewport.addEventListener('touchstart', startTouch, { passive: true });
    viewport.addEventListener('touchmove', moveTouch, { passive: false });
    viewport.addEventListener('touchend', endTouch);
    viewport.addEventListener('touchcancel', endTouch);
    syncPreference();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      preference.removeEventListener('change', syncPreference);
      viewport.removeEventListener('touchstart', startTouch);
      viewport.removeEventListener('touchmove', moveTouch);
      viewport.removeEventListener('touchend', endTouch);
      viewport.removeEventListener('touchcancel', endTouch);
      viewport.removeAttribute('data-ring');
    };
  }, []);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') return;
    suppressClick.current = false;
    if (!event.isPrimary || event.button !== 0 || !event.currentTarget.hasAttribute('data-ring')) {
      return;
    }

    motion.current.velocity = 0;
    drag.current = createDrag(event.pointerId, event.clientX, event.timeStamp);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') return;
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

    rotateRing(currentTarget, active, motion.current, clientX, timeStamp);
  }

  function endDrag({
    currentTarget,
    pointerId,
    pointerType,
    timeStamp,
    type,
  }: PointerEvent<HTMLDivElement>) {
    if (pointerType === 'touch') return;
    const active = drag.current;
    if (active?.pointerId !== pointerId) return;
    settleRing(active, motion.current, timeStamp, type === 'pointerup');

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
