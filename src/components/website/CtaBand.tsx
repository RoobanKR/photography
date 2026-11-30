import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { STUDIO } from "@/components/website/content";
import { Reveal } from "@/components/website/effects";
import { eyebrow } from "@/components/website/theme";

/* Closing band on every inner page: one line, one button. */
export default function CtaBand({
  label = "Book now",
  title = "Tell us your date and venue",
  text = "We'll check availability and send our packages the same day.",
}: {
  label?: string;
  title?: string;
  text?: string;
}) {
  return (
    <section className="border-t border-white/10 bg-[#141414] py-16 text-center sm:py-20">
      <div className="mx-auto max-w-[800px] px-5 sm:px-10">
        <Reveal>
          <p className={`${eyebrow} text-[#ffd645]`}>{label}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-5 text-xl font-light uppercase tracking-[0.2em] text-white sm:text-3xl sm:tracking-[0.25em]">{title}</h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-[2] tracking-wide text-white/50">{text}</p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/book"
              className="group inline-flex items-center gap-3 bg-[#ffd645] px-10 py-4 text-[11px] uppercase tracking-[0.4em] text-[#141414] transition-colors hover:bg-[#deb7a6]"
            >
              Book now <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={`tel:${STUDIO.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-3 border border-white/30 px-8 py-4 text-[11px] uppercase tracking-[0.35em] text-white transition-colors hover:border-[#ffd645] hover:text-[#ffd645]"
            >
              {STUDIO.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
