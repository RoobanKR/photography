import type { Metadata } from "next";
import PageHeader from "@/components/website/PageHeader";
import CtaBand from "@/components/website/CtaBand";
import { COUNTERS, INTRO_IMAGE, PARALLAX_BACKDROP, PORTFOLIO, STUDIO } from "@/components/website/content";
import { Counter, LetterHeading, Reveal, RevealImage } from "@/components/website/effects";
import { display, eyebrow } from "@/components/website/theme";

export const metadata: Metadata = {
  title: "About the Studio",
  description:
    `${STUDIO.name} is a wedding photography and film studio based in ${STUDIO.city}, ${STUDIO.region}, ` +
    "covering weddings, corporate work and family events across India.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow={`Welcome to ${STUDIO.name}`}
        title="About Us"
        intro="A team of photographers and filmmakers who believe the best pictures are the ones you feel."
        backdrop={PARALLAX_BACKDROP}
      />

      {/* --- the studio --- */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 sm:px-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative -mx-5 order-2 h-[420px] sm:mx-0 sm:h-[560px] lg:order-1">
            <RevealImage src={INTRO_IMAGE} alt={`Wedding couple photographed by ${STUDIO.name} in ${STUDIO.city}`} className="absolute left-0 top-0 h-[80%] w-full sm:w-[72%]" />
            <RevealImage
              src={PORTFOLIO[0]}
              alt={`Bridal portrait by ${STUDIO.name}, ${STUDIO.city}`}
              className="absolute bottom-0 right-0 h-[52%] w-[46%] border-[10px] border-[#141414]"
            />
          </div>

          <div className="order-1 lg:order-2">
            <Reveal>
              <p className={`${eyebrow} text-[#ffd645]`}>Our story</p>
            </Reveal>
            <LetterHeading text="Quiet on the day, loud in the album" className={`${display} mt-6 text-xl leading-[1.6] text-white sm:text-3xl`} />
            <Reveal delay={0.3}>
              <div className="mt-8 max-w-xl space-y-6 text-base leading-[2] tracking-wide text-white/55">
                <p>
                  We started {STUDIO.name} because too many wedding photos looked like they had been taken at someone else&apos;s
                  wedding. Same poses, same light, same album. We wanted to make the kind of pictures a family actually sits down
                  and looks through years later.
                </p>
                <p>
                  So we work quietly. We learn the family before the day, we watch for the moments nobody is arranging, and we keep
                  the posed portraits short so you can be at your own wedding. The same approach carries into our corporate and
                  family work.
                </p>
                <p>
                  Most of the families who book us were guests at someone else&apos;s wedding first. Word of mouth is the only
                  advertising we have ever really had, so we treat every event as though the next one depends on it — because it
                  usually does.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* --- numbers --- */}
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

      <CtaBand label="Work with us" title="Let's tell your story" />
    </>
  );
}
