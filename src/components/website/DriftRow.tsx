"use client";

import { useEffect, useRef, type ReactNode } from "react";

/* A row that drifts sideways on its own and can also be swiped.

   The track is a real horizontal scroller rather than a CSS transform, so a
   touch behaves the way a phone's touch should: flick it and let go and the
   browser carries it on with its own momentum, instead of stopping dead the
   moment the finger leaves the glass. The drift waits a couple of seconds
   after you stop and then picks up from wherever you left it.

   `children` must be the same run of items TWICE: the drift wraps by half the
   track, so one copy slides in behind the other and the loop never shows a
   seam. Half the track also has to be wider than the screen for that to hold,
   which is what the `copies` sums in FilmStrip and the reviews row are for. */
export default function DriftRow({
  children,
  speed = 0.35,
  reverse = false,
  className = "",
  innerClassName = "",
}: {
  children: ReactNode;
  speed?: number;
  reverse?: boolean;
  className?: string;
  innerClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Reverse rows start one copy in, so there is track to the left of them.
    let pos = reverse ? el.scrollWidth / 2 : 0;
    el.scrollLeft = pos;

    let hovering = false;
    let holding = false;
    let userUntil = 0;
    let frame = 0;

    const step = () => {
      frame = requestAnimationFrame(step);
      const loop = el.scrollWidth / 2;
      if (loop < 1) return;

      /* Anything that moved the scroller other than us — a drag, a flick still
         gliding, a trackpad, the keyboard — wins: take its position as the new
         truth and keep out of the way until it settles. Touching scrollLeft
         mid-flick would kill the momentum. */
      if (Math.abs(el.scrollLeft - pos) > 1.5) {
        pos = el.scrollLeft;
        userUntil = performance.now() + 2000;
      }
      if (hovering || holding || performance.now() < userUntil) return;

      pos += reverse ? -speed : speed;
      if (pos >= loop) pos -= loop;
      if (pos <= 0) pos += loop;
      el.scrollLeft = pos;
    };

    const onEnter = () => (hovering = true);
    const onLeave = () => (hovering = false);
    const onDown = () => (holding = true);
    const onUp = () => {
      holding = false;
      // Let the fling run itself out before the drift takes over again.
      userUntil = performance.now() + 2000;
    };

    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    el.addEventListener("touchstart", onDown, { passive: true });
    window.addEventListener("touchend", onUp, { passive: true });

    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      el.removeEventListener("touchstart", onDown);
      window.removeEventListener("touchend", onUp);
    };
  }, [reverse, speed]);

  return (
    <div ref={ref} className={`site-drift overflow-x-auto overflow-y-hidden ${className}`}>
      <div className={`flex w-max ${innerClassName}`}>{children}</div>
    </div>
  );
}
