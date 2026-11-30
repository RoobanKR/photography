"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useScrolled } from "@/components/website/clientState";
import { STUDIO } from "@/components/website/content";
import { EASE } from "@/components/website/theme";

/* Back-to-top and WhatsApp, pinned to every page of the site. */
export default function FloatingButtons() {
  const show = useScrolled(400);

  const text = encodeURIComponent(`Hi ${STUDIO.name}, I'd like to know more about booking a shoot.`);

  return (
    <>
      <AnimatePresence>
        {show && (
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-4 right-4 z-30 flex h-10 w-10 items-center justify-center border border-white/20 bg-[#141414] text-[#ffd645] shadow-xl transition-colors hover:border-[#ffd645] hover:bg-[#ffd645] hover:text-[#141414] sm:bottom-6 sm:right-6 sm:h-12 sm:w-12"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4 sm:h-5 sm:w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.a
        href={`https://wa.me/${STUDIO.whatsapp}?text=${text}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group fixed bottom-4 left-4 z-30 flex items-center sm:bottom-6 sm:left-6"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.6, ease: EASE }}
      >
        <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/30 transition-transform group-hover:scale-110 sm:h-14 sm:w-14">
          <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-40" />
          <svg viewBox="0 0 32 32" className="relative h-5 w-5 fill-current sm:h-7 sm:w-7" aria-hidden>
            <path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.3.6 4.54 1.74 6.52L3 29l6.65-1.74A12.95 12.95 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.62c-2 0-3.96-.54-5.67-1.55l-.4-.24-3.95 1.03 1.05-3.85-.26-.4a10.6 10.6 0 0 1-1.63-5.62c0-5.86 4.78-10.63 10.67-10.63 5.87 0 10.64 4.77 10.64 10.64 0 5.86-4.77 10.62-10.45 10.62Zm5.84-7.96c-.32-.16-1.88-.93-2.17-1.04-.29-.1-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.35-.26-.62-.52-.53-.71-.54h-.6c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.2 2 .12.61-.09 1.88-.77 2.14-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z" />
          </svg>
        </span>
        <span className="pointer-events-none ml-3 -translate-x-2 whitespace-nowrap bg-[#141414] px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
          Chat with us
        </span>
      </motion.a>
    </>
  );
}
