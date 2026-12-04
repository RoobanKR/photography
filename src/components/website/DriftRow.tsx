"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

/* A row of photos (or review cards) that drifts sideways on its own.

   Hold a finger — or press a mouse button — anywhere on the row and that row
   stops where it is. Let go and it carries on from the same spot. Only the row
   under the finger stops: every other row on the page keeps drifting, because
   the held state lives in this component and the listener that clears it is
   attached only while this row is the one being held.

   The row is NOT a scroller: a touch does not drag the photos, it only holds
   them still, and a swipe up or down scrolls the page as it would anywhere
   else. Holding also selects nothing — no highlighted text, no dragged image,
   no long-press image menu.

   `children` must be the same run of items twice: the track slides by exactly
   half its width and then starts again, so the loop never shows a seam. */
export default function DriftRow({
  children,
  speed = 30,
  reverse = false,
  className = "",
  innerClassName = "",
}: {
  children: ReactNode;
  /** Pixels per second, so a long row and a short one drift at the same pace. */
  speed?: number;
  reverse?: boolean;
  className?: string;
  innerClassName?: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [held, setHeld] = useState(false);
  const [seconds, setSeconds] = useState(70);

  /* One loop is half the track. Timing it from the real width keeps every row
     moving at the same speed whether it holds five photos or twenty-four, and
     a resize (or a late-loading photo) re-times it. */
  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const loop = el.scrollWidth / 2;
      if (loop > 0) setSeconds(loop / speed);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [speed]);

  /* While this row is held, watch for the finger coming up anywhere — it may
     well leave the screen outside the row. The listener goes away with the
     hold, so one row's release can never resume another's. */
  useEffect(() => {
    if (!held) return;
    const release = () => setHeld(false);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    window.addEventListener("touchend", release);
    window.addEventListener("touchcancel", release);
    return () => {
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      window.removeEventListener("touchend", release);
      window.removeEventListener("touchcancel", release);
    };
  }, [held]);

  return (
    <div className={`site-drift overflow-hidden ${className}`} onPointerDown={() => setHeld(true)}>
      <div
        ref={track}
        style={{ animationDuration: `${seconds}s` }}
        className={`flex w-max ${reverse ? "site-strip-reverse" : "site-strip"} ${held ? "is-held" : ""} ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
