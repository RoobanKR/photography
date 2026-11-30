import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/website/PageHeader";
import CtaBand from "@/components/website/CtaBand";
import { PARALLAX_BACKDROP, PLANS } from "@/components/website/content";
import { Reveal } from "@/components/website/effects";

export const metadata: Metadata = {
  title: "Pricing plans",
  description: "Three coverage packages, from single-day to a full wedding story.",
};

export default function PlansPage() {
  return (
    <>
      <PageHeader
        eyebrow="Packages"
        title="Pricing Plans"
        intro="Choose the package that fits your story. Every quote is customised once we know your dates, venues and the events you need covered."
        backdrop={PARALLAX_BACKDROP}
      />

      <section className="bg-[#141414] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-10">
          <div className="grid items-center gap-8 md:grid-cols-3">
            {PLANS.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 0.15}>
                <div
                  className={`relative border px-8 py-12 text-center ${
                    plan.featured ? "border-[#ffd645]/70 bg-white/[0.04] md:py-16" : "border-white/12"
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
