import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/website/PageHeader";
import CtaBand from "@/components/website/CtaBand";
import { PLANS, PLANS_BACKDROP, PLANS_CREW } from "@/components/website/content";
import { Reveal } from "@/components/website/effects";

export const metadata: Metadata = {
  title: "Pricing plans",
  description: "Two coverage packages, from single-day cover to a full wedding and reception.",
};

export default function PlansPage() {
  return (
    <>
      <PageHeader
        eyebrow="Packages"
        title="Pricing Plans"
        intro="Choose the package that fits your story. Every quote is customised once we know your dates, venues and the events you need covered."
        backdrop={PLANS_BACKDROP}
      />

      <section className="relative overflow-hidden bg-[#141414] py-16 text-white sm:py-24">
        {/* The crew at work, behind the cards: cameraman and couple on the left, the
            light man on the right. Dimmed hard, with the seam between the two halves
            faded out, so the package cards stay the thing you read. */}
        <div aria-hidden className="absolute inset-0 grid grid-cols-1 sm:grid-cols-2">
          <img src={PLANS_CREW.left} alt="" className="h-full w-full object-cover opacity-30" />
          {/* A left/right split makes no sense once the cards stack, so phones get the one frame. */}
          <img src={PLANS_CREW.right} alt="" className="hidden h-full w-full object-cover opacity-30 sm:block" />
        </div>
        {/* Flat veil, not a left-to-right gradient: the two crew members sit mid-half,
            exactly where a horizontal gradient would darken them most. */}
        <div aria-hidden className="absolute inset-0 bg-[#141414]/60" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#141414] via-transparent to-[#141414]" />

        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-10">
          <div className="mx-auto grid max-w-[820px] items-center gap-8 md:grid-cols-2">
            {PLANS.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 0.15}>
                <div
                  className={`relative border px-8 py-12 text-center backdrop-blur-sm ${
                    plan.featured ? "border-[#ffd645]/70 bg-[#141414]/80 md:py-16" : "border-white/12 bg-[#141414]/70"
                  }`}
                >
                  {plan.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#ffd645] px-4 py-1 text-[9px] uppercase tracking-[0.35em] text-[#141414]">
                      Most loved
                    </span>
                  )}
                  <h2 className="text-xl uppercase tracking-[0.35em] text-white">{plan.name}</h2>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-white/40">{plan.text}</p>
                  <p className={`mt-8 text-3xl uppercase tracking-[0.3em] ${plan.featured ? "text-[#ffd645]" : "text-white/45"}`}>Discuss</p>
                  <ul className="mt-8 space-y-3 text-sm tracking-wide text-white/55">
                    {plan.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <Link
                    href="/book"
                    className={`mt-10 inline-block border px-8 py-3 text-[10px] uppercase tracking-[0.35em] transition-colors ${
                      plan.featured
                        ? "border-[#ffd645] text-[#ffd645] hover:bg-[#ffd645] hover:text-[#141414]"
                        : "border-white/30 text-white hover:border-[#ffd645] hover:text-[#ffd645]"
                    }`}
                  >
                    Enquire now
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <p className="mx-auto mt-14 max-w-2xl text-center text-sm leading-[2] tracking-wide text-white/45">
              Travel, stay and any additional events are quoted separately so you only pay for what you actually need. Albums,
              extra films and raw footage can be added to any package.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand label="Not sure which" title="Tell us the day, we'll suggest a package" />
    </>
  );
}
