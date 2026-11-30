import type { Metadata } from "next";
import { Download, QrCode, ScanFace } from "lucide-react";
import PageHeader from "@/components/website/PageHeader";
import CtaBand from "@/components/website/CtaBand";
import { COUNTERS, GALLERY_FEATURES, PARALLAX_BACKDROP, PORTFOLIO, STORIES, STUDIO } from "@/components/website/content";
import { Counter, LetterHeading, Reveal, RevealImage } from "@/components/website/effects";
import { display, eyebrow } from "@/components/website/theme";

export const metadata: Metadata = {
  title: "About us",
  description: `${STUDIO.name} is a photography and film studio covering weddings, corporate work and family events across India.`,
};

const ICONS = { qr: QrCode, face: ScanFace, download: Download };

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
            <RevealImage src={STORIES[0].image} alt="Wedding couple" className="absolute left-0 top-0 h-[80%] w-full sm:w-[72%]" />
            <RevealImage
              src={PORTFOLIO[0]}
              alt="Bride portrait"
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

      {/* --- how the work is delivered --- */}
      <section className="py-16 text-white sm:py-24">
        <div className="mx-auto max-w-[1300px] px-5 sm:px-10">
          <div className="text-center">
            <Reveal>
              <p className={`${eyebrow} text-[#ffd645]`}>Online galleries</p>
            </Reveal>
            <LetterHeading text="Delivered Beautifully" className={`${display} mt-5 text-2xl text-white sm:text-4xl`} />
            <Reveal delay={0.2}>
              <p className="mx-auto mt-6 max-w-xl text-sm leading-[2] tracking-wide text-white/55">
                Every event gets its own private gallery. Share one link or QR code with family and guests — no app to install.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-10 sm:grid-cols-3">
            {GALLERY_FEATURES.map((feature, i) => {
              const Icon = ICONS[feature.icon];
              return (
                <Reveal key={feature.title} delay={i * 0.12} className="text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center border border-[#ffd645]/40 text-[#ffd645]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 text-sm uppercase tracking-[0.25em] text-white">{feature.title}</h3>
                  <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed tracking-wide text-white/50">{feature.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand label="Work with us" title="Let's tell your story" />
    </>
  );
}
