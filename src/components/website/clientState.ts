"use client";

import { useSyncExternalStore } from "react";
import { getToken } from "@/lib/api";

/* Two bits of browser-only state the site chrome needs. Read through
   useSyncExternalStore so the server renders the "not yet known" value and the
   client swaps in the real one on hydration — no setState inside an effect. */

const subscribeToScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

/** True once the page has scrolled past `offset` pixels. */
export function useScrolled(offset = 40) {
  return useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > offset,
    () => false,
  );
}

// The token only changes on login/logout, which reloads the page.
const subscribeToToken = () => () => {};

/** True when a studio token is stored in this browser. */
export function useSignedIn() {
  return useSyncExternalStore(
    subscribeToToken,
    () => Boolean(getToken()),
    () => false,
  );
}
