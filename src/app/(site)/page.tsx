import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/website/Hero";
import FilmStrip from "@/components/website/FilmStrip";
import DriftRow from "@/components/website/DriftRow";
import CtaBand from "@/components/website/CtaBand";
import ReviewCard from "@/components/website/ReviewCard";
import { CATEGORIES, COUNTERS, GOOGLE_REVIEW_URL, INTRO_IMAGE, MARQUEE, PORTFOLIO, REVIEWS, STORIES, STUDIO } from "@/components/website/content";
import { Counter, LetterHeading, Reveal, RevealImage } from "@/components/website/effects";
import { display, eyebrow, goldButton, outlineButton } from "@/components/website/theme";

/* The home page carries the words people actually search for — the studio's
   name, the city, and what it does — in the title and the first paragraph,
   not only in a meta tag. */
export const metadata: Metadata = {
  title: `Wedding Photographers in ${STUDIO.city} | ${STUDIO.name}`,
  description:
    `${STUDIO.name} — candid and traditional wedding photography, documentary wedding films, ` +
    `pre-wedding shoots, baby showers and corporate coverage in ${STUDIO.city}, ${STUDIO.region}. ` +
    `Call ${STUDIO.phone} to check your date.`,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* The page's one real heading. It is read out by screen readers and by
          search engines, and it says what this page is — the hero's own word
          changes with every slide, so it cannot do that job. */}
      <h1 className="sr-only">
        {STUDIO.name} — wedding photographers in {STUDIO.city}, {STUDIO.region}
      </h1>
      <Intro />
      <Marquee />
      <CategoryBands />
      <Counters />
      <StoriesTeaser />
      <ReviewsTeaser />
      <CtaBand />
    </>
  );
}

/* ---------------- intro ---------------- */
function Intro() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 sm:px-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal>
            {/* Written out rather than using the shared `eyebrow`: this is the
                page's opening line, so it runs a size or two above the rest. */}
            <p className="text-[13px] font-light uppercase leading-[1.9] tracking-[0.4em] text-[#ffd645] sm:text-[15px] sm:tracking-[0.45em]">
              Welcome to {STUDIO.name}
            </p>
          </Reveal>
          <LetterHeading
            text="Wedding Photography & Cinematography"
            className={`${display} mt-6 text-2xl leading-[1.5] text-white sm:text-4xl`}
          />
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-xl text-base leading-[2] tracking-wide text-white/55">
              We are a team of photographers and filmmakers in {STUDIO.city} who believe the best pictures are the ones you
              feel. We stay quiet, watch closely and capture your day as it truly happened — the laughter, the nerves and the
              little moments in between. Weddings, receptions and family milestones across {STUDIO.region} and the rest of
              India.
            </p>
          </Reveal>
          <Reveal delay={0.45}>
            <Link
              href="/about"
              className="group mt-10 inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-white transition-colors hover:text-[#ffd645]"
            >
              <span className="h-px w-12 bg-[#ffd645] transition-all duration-500 group-hover:w-20" />
              More about us
            </Link>
          </Reveal>
        </div>

        <div className="relative -mx-5 h-[420px] sm:mx-0 sm:h-[560px]">
          <RevealImage src={INTRO_IMAGE} alt={`Wedding couple photographed by ${STUDIO.name} in ${STUDIO.city}`} className="absolute right-0 top-0 h-[80%] w-full sm:w-[72%]" />
          <RevealImage
            src={PORTFOLIO[0]}
            alt={`Bridal portrait by ${STUDIO.name}, ${STUDIO.city}`}
            className="absolute bottom-0 left-0 h-[52%] w-[46%] border-[10px] border-[#141414]"
          />
        </div>
      </div>
    </section>
  );
}

/* ---------------- marquee ---------------- */
function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="overflow-hidden border-y border-white/10 bg-[#141414] py-5">
      <div className="site-marquee flex w-max items-center gap-12 whitespace-nowrap">
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-12">
            <span
              className={`text-4xl font-light uppercase tracking-[0.25em] sm:text-6xl ${
                i % 2 ? "text-white/85" : "text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.35)]"
              }`}
            >
              {item}
            </span>
            <span className="text-2xl text-[#ffd645]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- what we do ----------------
   The base site's home page is a run of category bands: a gold title over a
   full-bleed strip of photos. Each one links through to its own page. */
function CategoryBands() {
  return (
    <section className="overflow-hidden bg-[#141414] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 text-center sm:px-10">
        <Reveal>
          <p className={`${eyebrow} text-[#ffd645]`}>What we do</p>
        </Reveal>
        <LetterHeading text="Our Services" className={`${display} mt-5 text-2xl text-white sm:text-4xl`} />
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-[2] tracking-wide text-white/55">
            From intimate ceremonies to grand celebrations, every story gets the same care.
          </p>
        </Reveal>
      </div>

      <div className="mt-14 sm:mt-20">
        {CATEGORIES.map((category, i) => (
          <div key={category.slug} className="pb-12 sm:pb-16">
            <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
              <div className="h-px w-full bg-white/10" />
            </div>

            <Reveal>
              <Link href={`/portfolio/${category.slug}`} className="group block">
                <h3 className="mt-10 px-5 text-center text-lg font-light uppercase tracking-[0.3em] text-[#ffd645] transition-opacity group-hover:opacity-80 sm:mt-12 sm:text-2xl">
                  {category.title}
                </h3>
              </Link>
              <p className="mx-auto mt-4 max-w-lg px-5 text-center text-[13px] leading-relaxed tracking-wide text-white/45">
                {category.text}
              </p>
            </Reveal>

            <div className="mt-8 sm:mt-10">
              {/* The whole gallery drifts past here, not just the five-frame
                  teaser the strip used to hold. */}
              <FilmStrip images={category.gallery} reverse={i % 2 === 1} />
            </div>

            <div className="mt-8 text-center">
              <Link
                href={`/portfolio/${category.slug}`}
                className="group inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-white/55 transition-colors hover:text-[#ffd645]"
              >
                View gallery <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- counters ---------------- */
function Counters() {
  return (
    <section className="border-y border-white/10 bg-[#141414] py-14 sm:py-20">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-y-10 px-5 sm:px-10 lg:grid-cols-4">
        {COUNTERS.map((c, i) => (
          <Reveal key={c.label} delay={i * 0.12} className="relative flex h-32 items-center justify-center text-center">
            <span className="absolute inset-0 flex items-center justify-center text-[90px] font-light leading-none text-[#ffd645]/20 sm:text-[120px]">
              <Counter value={c.value} suffix={c.suffix} />
            </span>
            <span className="relative max-w-[10rem] text-[11px] font-light uppercase tracking-[0.35em] text-white/60">{c.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- reviews ----------------
   A row that drifts sideways on its own, like the photo strips above it, and
   stops when the pointer is on it so a quote can be read. /reviews has them all. */
function ReviewsTeaser() {
  // Half the track must be wider than the screen for the loop to be seamless, so
  // the reviews are repeated before the track is doubled — same trick as FilmStrip.
  const run = [...REVIEWS, ...REVIEWS];
  const track = [...run, ...run];

  return (
    <section className="border-t border-white/10 bg-[#141414] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 text-center sm:px-10">
        <Reveal>
          <p className={`${eyebrow} text-[#ffd645]`}>Kind words</p>
        </Reveal>
        <LetterHeading text="What Families Say" className={`${display} mt-5 text-2xl text-white sm:text-4xl`} />
      </div>

      {/* Full-bleed, so cards run off both edges rather than stopping at the gutter.
          Same scroller as the photo strips, so a swipe carries on after the
          finger leaves — just drifting a little quicker. */}
      <DriftRow className="mt-12" innerClassName="items-stretch gap-5" speed={45}>
        {track.map((review, i) => (
          <div key={i} className="w-[260px] shrink-0 sm:w-[300px]" aria-hidden={i >= REVIEWS.length}>
            <ReviewCard review={review} />
          </div>
        ))}
      </DriftRow>

      <div className="mt-12 flex flex-col items-center justify-center gap-4 px-5 sm:flex-row">
        <Link href="/reviews" className={outlineButton}>
          All reviews
        </Link>
        <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noreferrer noopener" className={goldButton}>
          Write a review
        </a>
      </div>
    </section>
  );
}

/* ---------------- recent stories ---------------- */
function StoriesTeaser() {
  return (
    <section className="bg-[#141414] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="text-center">
          <Reveal>
            <p className={`${eyebrow} text-[#ffd645]`}>Love stories</p>
          </Reveal>
          <LetterHeading text="Recent Weddings" className={`${display} mt-5 text-2xl text-white sm:text-4xl`} />
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STORIES.map((story, i) => (
            <Reveal key={story.names} delay={(i % 4) * 0.1}>
              <Link href="/stories" className="group block">
                <div className="overflow-hidden">
                  <RevealImage
                    src={story.image}
                    alt={`${story.names} — ${story.place}`}
                    className="aspect-[4/5] w-full"
                    imgClassName="transition-transform duration-[1.6s] ease-out group-hover:scale-110"
                  />
                </div>
                <p className={`${eyebrow} mt-5 text-white/40`}>{story.place}</p>
                <h3 className="mt-3 text-base font-light uppercase tracking-[0.25em] text-white transition-colors group-hover:text-[#ffd645]">
                  {story.names}
                </h3>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/stories"
            className="inline-flex items-center gap-3 border border-white/30 px-8 py-3.5 text-[10px] uppercase tracking-[0.35em] text-white transition-colors hover:border-[#ffd645] hover:text-[#ffd645]"
          >
            All stories
          </Link>
        </div>
      </div>
    </section>
  );
}
