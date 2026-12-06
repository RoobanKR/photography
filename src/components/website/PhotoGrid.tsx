"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { fullSize, isWidePhoto, photoFocus } from "@/components/website/content";
import { EASE } from "@/components/website/theme";

/* A mosaic of photos that opens into a full-screen lightbox. Used by the
   portfolio category pages and by the home page's photography band. */
export default function PhotoGrid({
  images,
  columns = 3,
  alt = "Photograph",
}: {
  images: string[];
  columns?: 2 | 3;
  /* What this set of photos is of, e.g. "Wedding photography in Coimbatore".
     It becomes each cell's alt text, which is what image search reads and
     what a screen reader says. */
  alt?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % images.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + images.length) % images.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, images.length]);

  return (
    <>
      {/* Dense packing, so a full-width photo leaves no hole behind it. */}
      <div
        className={`grid grid-flow-row-dense grid-cols-2 gap-2 sm:gap-3 ${columns === 3 ? "md:grid-cols-3" : ""}`}
      >
        {images.map((src, i) => (
          <motion.button
            key={`${src}-${i}`}
            onClick={() => setOpen(i)}
            /* The tall cell is a desktop idea: on a phone it throws the two columns
               out of step and leaves the last photo sitting alone. */
            className={`group relative overflow-hidden ${
              isWidePhoto(src) ? "col-span-2" : i % 5 === 0 ? "md:row-span-2" : ""
            }`}
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease: EASE }}
          >
            <img
              src={src}
              alt={`${alt} — photo ${i + 1}`}
              loading="lazy"
              style={{ objectPosition: photoFocus(src) }}
              className={`h-full w-full object-cover transition-all duration-[1.2s] ease-out group-hover:scale-110 group-hover:brightness-75 ${
                isWidePhoto(src) ? "aspect-[3/2]" : `aspect-[3/4] ${i % 5 === 0 ? "md:aspect-auto" : ""}`
              }`}
            />
            <span className="absolute inset-3 flex items-center justify-center border border-white/0 transition-all duration-700 group-hover:border-[#ffd645]/70">
              <span className="translate-y-3 text-[10px] uppercase tracking-[0.4em] text-white opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100">
                View
              </span>
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={open}
                src={fullSize(images[open])}
                alt=""
                className="max-h-[88vh] max-w-full object-contain"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: EASE }}
                onClick={(e) => e.stopPropagation()}
              />
            </AnimatePresence>

            <button className="absolute right-5 top-5 p-2 text-white/70 hover:text-white" aria-label="Close">
              <X className="h-6 w-6" />
            </button>
            <button
              className="absolute left-3 top-1/2 -translate-y-1/2 p-3 text-white/70 hover:text-white"
              onClick={(e) => {
                e.stopPropagation();
                setOpen((open - 1 + images.length) % images.length);
              }}
              aria-label="Previous photo"
            >
              <ChevronLeft className="h-8 w-8" />
            </button>
            <button
              className="absolute right-3 top-1/2 -translate-y-1/2 p-3 text-white/70 hover:text-white"
              onClick={(e) => {
                e.stopPropagation();
                setOpen((open + 1) % images.length);
              }}
              aria-label="Next photo"
            >
              <ChevronRight className="h-8 w-8" />
            </button>
            <span className="absolute bottom-6 text-xs uppercase tracking-[0.3em] text-white/60">
              {open + 1} / {images.length}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
