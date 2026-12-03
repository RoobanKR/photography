/* Shared look of the public website, taken from the base site:
   one continuous near-black page, Josefin Sans in uppercase with wide letter
   spacing, gold section titles, a blush wordmark, hairline rules and square
   corners throughout.

   Palette: ink #141414 (page), gold #ffd645 (titles and the wordmark), blush #deb7a6 (button hover). */

export const EASE = [0.22, 1, 0.36, 1] as const;

// Small uppercase label above a section heading
export const eyebrow = "text-[11px] font-light uppercase tracking-[0.45em]";

// Section heading: light, uppercase, very wide letter spacing
export const display = "font-light uppercase tracking-[0.12em] sm:tracking-[0.2em]";

// Hairline divider used between bands of the page
export const rule = "h-px w-full bg-white/10";

// Square outlined button
export const outlineButton =
  "inline-flex items-center gap-3 border border-white/30 px-8 py-3.5 text-[10px] uppercase tracking-[0.35em] text-white transition-colors hover:border-[#ffd645] hover:text-[#ffd645]";

// Solid gold button
export const goldButton =
  "inline-flex items-center gap-3 bg-[#ffd645] px-10 py-4 text-[11px] uppercase tracking-[0.4em] text-[#141414] transition-colors hover:bg-[#deb7a6]";
