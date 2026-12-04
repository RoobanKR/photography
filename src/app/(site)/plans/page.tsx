import type { Metadata } from "next";
import Link from "next/link";
import { Check, X } from "lucide-react";
import PageHeader from "@/components/website/PageHeader";
import CtaBand from "@/components/website/CtaBand";
import { PLANS, PLAN_FEATURES, PLANS_BACKDROP, PLANS_CREW } from "@/components/website/content";
import { Reveal } from "@/components/website/effects";
import { eyebrow } from "@/components/website/theme";

export const metadata: Metadata = {
  title: "Wedding Photography Packages & Prices",
  description:
    "Three wedding photography packages compared line by line — Standard, Premium and Luxury — from " +
    "single-day cover to full documentary coverage of the wedding and reception in Coimbatore.",
  alternates: { canonical: "/plans" },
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
            light man on the right. Both frames read clearly now — the cards above
            them are solid enough to stay the thing you read. */}
        <div aria-hidden className="absolute inset-0 grid grid-rows-2 sm:grid-cols-2 sm:grid-rows-1">
          {/* Side by side on a wide screen; stacked on a phone, where the section is
              tall and narrow, so each frame keeps its shape instead of being cropped
              to a sliver. */}
          <img src={PLANS_CREW.left} alt="" className="h-full w-full object-cover opacity-50 sm:opacity-40" />
          <img src={PLANS_CREW.right} alt="" className="h-full w-full object-cover opacity-50 sm:opacity-40" />
        </div>
        {/* Flat veil, not a left-to-right gradient: the two crew members sit mid-half,
            exactly where a horizontal gradient would darken them most. */}
        {/* Phones get the brighter backdrop they were asked for; on a laptop the
            cards sit wider and thinner, so the frames go back to a whisper. */}
        <div aria-hidden className="absolute inset-0 bg-[#141414]/40 sm:bg-[#141414]/55" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#141414] via-transparent to-[#141414]" />

        <div className="relative mx-auto max-w-[1340px] px-5 sm:px-10">
          {/* Stretched, not centred: both cards carry the same rows, so they should
              run to the same height and line up row for row. */}
          {/* Three packages: side by side once there is room for them, stacked
              below that rather than squeezed into unreadable columns. */}
          <div className="mx-auto grid max-w-[880px] gap-8 lg:max-w-none lg:grid-cols-3 lg:gap-6">
            {PLANS.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 0.15} className="h-full">
                <div
                  className={`relative flex h-full flex-col border px-7 py-12 backdrop-blur-sm sm:px-9 lg:px-7 ${
                    plan.featured ? "border-[#ffd645]/70 bg-[#141414]/90" : "border-white/12 bg-[#141414]/85"
                  }`}
                >
                  {plan.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#ffd645] px-4 py-1 text-[9px] uppercase tracking-[0.35em] text-[#141414]">
                      Most loved
                    </span>
                  )}

                  <div className="text-center">
                    <h2 className="text-xl uppercase tracking-[0.35em] text-white">{plan.name}</h2>
                    <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-white/40">{plan.text}</p>
                    <p className={`mt-8 text-3xl uppercase tracking-[0.3em] ${plan.featured ? "text-[#ffd645]" : "text-white/45"}`}>
                      Discuss
                    </p>
                  </div>

                  {/* Every row of PLAN_FEATURES appears on both cards. A row this
                      package does not include is still listed, crossed out, so the
                      two columns can be read against each other line by line. */}
                  <div className="mt-10 flex-1 border-t border-white/10 pt-8">
                    {PLAN_FEATURES.map((group) => (
                      <div key={group.title} className="mt-7 first:mt-0">
                        <p className={`${eyebrow} text-[10px] text-white/35`}>{group.title}</p>
                        <ul className="mt-4 space-y-3">
                          {group.items.map((item) => {
                            const value = item[plan.key];
                            const included = value !== false;
                            const label = typeof value === "string" ? value : item.label;

                            return (
                              <li key={item.label} className="flex items-start gap-3 text-[13px] leading-[1.6] tracking-wide">
                                <span
                                  role="img"
                                  aria-label={included ? "Included" : "Not included"}
                                  className="mt-0.5 shrink-0"
                                >
                                  {included ? (
                                    <Check aria-hidden className="h-4 w-4 text-[#4ade80]" />
                                  ) : (
                                    <X aria-hidden className="h-4 w-4 text-[#f87171]" />
                                  )}
                                </span>
                                <span className={included ? "text-white/70" : "text-white/25 line-through decoration-white/20"}>
                                  {label}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 text-center">
                    <Link
                      href="/book"
                      className={`inline-block border px-8 py-3 text-[10px] uppercase tracking-[0.35em] transition-colors ${
                        plan.featured
                          ? "border-[#ffd645] text-[#ffd645] hover:bg-[#ffd645] hover:text-[#141414]"
                          : "border-white/30 text-white hover:border-[#ffd645] hover:text-[#ffd645]"
                      }`}
                    >
                      Enquire now
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <p className="mx-auto mt-14 max-w-2xl text-center text-sm leading-[2] tracking-wide text-white/45">
              Anything crossed out above can still be added to either package. Travel, stay and extra events are quoted
              separately, so you only pay for what you actually need.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand label="Not sure which" title="Tell us the day, we'll suggest a package" />
    </>
  );
}
