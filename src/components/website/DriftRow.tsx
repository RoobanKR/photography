"use client";

import { useEffect, useId, useLayoutEffect, useReducer, useRef, useState, type ReactNode } from "react";

/* A row of photos (or review cards) that drifts sideways on its own.

   On a phone the row is a switch. Tap it and it stops — under your finger and
   after you lift it. Tap the same row again and it carries on from where it
   stopped. Only ever one row is stopped: tapping a second row lets the first
   one go, and scrolling a stopped row off the screen lets it go too, so the
   page is never left with frozen rows behind you. A swipe that scrolls the
   page is not a tap and stops nothing.

   On a desktop nothing changed: the row pauses while the pointer rests on it
   (that rule is in globals.css) or while a mouse button is held down.

   The row is not a scroller — a touch never drags the photos sideways — and
   holding one selects no text and picks up no image.

   `children` must be the same run of items twice: the track slides by exactly
   half its width and then starts again, so the loop never shows a seam. */

/* Which row is currently stopped, shared by every row on the page. A module
   variable rather than context: the rows are scattered across the page and
   only ever need this one fact about each other. */
let stoppedRow: string | null = null;
const watchers = new Set<() => void>();
function stopRow(row: string | null) {
  stoppedRow = row;
  watchers.forEach((tell) => tell());
}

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
  const box = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  /* This row's name in the shared value above — React hands each row its own,
     and the same one on the server and in the browser. */
  const me = useId();

  const [, bump] = useReducer((n: number) => n + 1, 0);
  const [pressed, setPressed] = useState(false);
  const [seconds, setSeconds] = useState(70);

  const stopped = stoppedRow === me;

  // Re-render this row whenever the shared "which row is stopped" value changes.
  useEffect(() => {
    watchers.add(bump);
    return () => {
      watchers.delete(bump);
    };
  }, []);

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

  /* While a finger or a button is down on this row, wait for it to come up —
     it may well leave the screen outside the row. A finger that barely moved
     was a tap, and a tap toggles this row; a finger that travelled was the
     page being scrolled, and that leaves nothing stopped. The browser fires
     pointercancel the moment it takes the gesture over for scrolling, which
     is the clearest signal of all that it was not a tap. */
  useEffect(() => {
    if (!pressed) return;

    /* Tap-to-stop is for phones and tablets, where a finger is how the page
       is read. A laptop keeps the hover behaviour it has had all along, so a
       click never leaves a row stopped. */
    const finish = (tapped: boolean) => {
      setPressed(false);
      start.current = null;
      if (!window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;
      if (!tapped) {
        if (stopped) stopRow(null);
        return;
      }
      stopRow(stopped ? null : me);
    };

    const up = (e: PointerEvent) => {
      const from = start.current;
      const moved = from ? Math.hypot(e.clientX - from.x, e.clientY - from.y) : 0;
      finish(moved < 10);
    };
    const cancel = () => finish(false);

    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
    window.addEventListener("touchcancel", cancel);
    return () => {
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
      window.removeEventListener("touchcancel", cancel);
    };
  }, [pressed, stopped, me]);

  /* Scroll a stopped row off the screen and it starts again by itself, so you
     never have to come back and tap it a second time. The observer is only the
     prompt to look: where the row is now is read off the page at that moment,
     because the first word an observer gives can describe where things were
     a scroll ago, and a row still on the screen must not be let go. */
  useEffect(() => {
    const el = box.current;
    if (!stopped || !el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) return;
        const seat = el.getBoundingClientRect();
        if (seat.bottom > 0 && seat.top < window.innerHeight) return;
        stopRow(null);
      },
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [stopped]);

  return (
    <div
      ref={box}
      className={`site-drift overflow-hidden ${className}`}
      onPointerDown={(e) => {
        start.current = { x: e.clientX, y: e.clientY };
        setPressed(true);
      }}
    >
      <div
        ref={track}
        style={{ animationDuration: `${seconds}s` }}
        className={`flex w-max ${reverse ? "site-strip-reverse" : "site-strip"} ${
          pressed || stopped ? "is-held" : ""
        } ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
