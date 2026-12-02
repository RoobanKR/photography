"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Instagram, Youtube } from "lucide-react";
import { HERO_SLIDES, STUDIO } from "@/components/website/content";
import { LetterHeading } from "@/components/website/effects";
import { EASE, eyebrow } from "@/components/website/theme";

const SLIDE_MS = 6500;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    const timer = setTimeout(() => setIndex((i) => (i + 1) % HERO_SLIDES.length), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [index]);

  const go = (step: number) => setIndex((i) => (i + step + HERO_SLIDES.length) % HERO_SLIDES.length);
  const slide = HERO_SLIDES[index];

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[560px] overflow-hidden bg-[#141414]">
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        >
          {/* The wide frame is the default; a phone gets the slide's tall cut when
              it has one, so the faces survive the crop. <picture> means only the
              one the viewport matches is ever downloaded. */}
          <picture>
            {slide.imageMobile && <source media="(max-width: 639px)" srcSet={slide.imageMobile} />}
            <img src={slide.image} alt="" className="site-kenburns h-full w-full object-cover" />
          </picture>
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-[#141414]/70 via-[#141414]/25 to-[#141414]" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.55)]"
      >
        <AnimatePresence mode="wait">
          <motion.div key={index} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5 }}>
            <motion.p
              className={`${eyebrow} text-[9px] leading-[2] text-white/70 sm:text-[11px]`}
              initial={{ opacity: 0, letterSpacing: "0.8em" }}
              animate={{ opacity: 1, letterSpacing: "0.45em" }}
              transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
            >
              {slide.kicker}
            </motion.p>
            <LetterHeading
              as="h1"
              text={slide.title}
              className="mt-6 text-4xl font-light uppercase tracking-[0.15em] sm:text-7xl sm:tracking-[0.25em] lg:text-8xl"
            />
            <motion.p
              className="mt-7 text-[11px] font-light uppercase tracking-[0.25em] text-white/70 sm:text-sm sm:tracking-[0.35em]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7, ease: EASE }}
            >
              {slide.subtitle}
            </motion.p>
          </motion.div>
        </AnimatePresence>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 1 }}>
          <Link
            href="/book"
            className="group mt-12 inline-flex items-center gap-3 border border-[#ffd645]/70 px-10 py-4 text-[11px] uppercase tracking-[0.4em] text-[#ffd645] transition-colors hover:bg-[#ffd645] hover:text-[#141414]"
          >
            Book your date <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </motion.div>

      {/* Socials on the left edge */}
      <div className="absolute bottom-10 left-5 z-10 hidden flex-col items-center gap-5 text-white/70 sm:flex sm:left-10">
        <a href={STUDIO.instagram} target="_blank" rel="noreferrer" className="hover:text-[#ffd645]">
          <Instagram className="h-4 w-4" />
        </a>
        <a href={STUDIO.youtube} target="_blank" rel="noreferrer" className="hover:text-[#ffd645]">
          <Youtube className="h-4 w-4" />
        </a>
        <span className="h-16 w-px bg-white/40" />
      </div>

      {/* Slide controls */}
      <div className="absolute bottom-10 right-5 z-10 flex items-center gap-5 text-white sm:right-10">
        <button
          onClick={() => go(-1)}
          className="border border-white/25 p-2 transition-colors hover:border-[#ffd645] hover:text-[#ffd645]"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="hidden items-center gap-2 sm:flex">
          {HERO_SLIDES.map((_, i) => (
            <button key={i} onClick={() => setIndex(i)} className="relative h-px w-10 overflow-hidden bg-white/30" aria-label={`Slide ${i + 1}`}>
              {i === index && (
                <motion.span
                  className="absolute inset-y-0 left-0 bg-[#ffd645]"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: SLIDE_MS / 1000, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>
        <span className="text-xs tracking-[0.3em]">
          0{index + 1} / 0{HERO_SLIDES.length}
        </span>
        <button
          onClick={() => go(1)}
          className="border border-white/25 p-2 transition-colors hover:border-[#ffd645] hover:text-[#ffd645]"
          aria-label="Next slide"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
