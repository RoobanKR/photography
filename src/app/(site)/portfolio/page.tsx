import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/website/PageHeader";
import CtaBand from "@/components/website/CtaBand";
import { CATEGORIES, PARALLAX_BACKDROP } from "@/components/website/content";
import { Reveal } from "@/components/website/effects";

export const metadata: Metadata = {
  title: "Photography Portfolio",
  description:
    "Wedding photography, candid and documentary films, couple shoots, maternity and baby showers, " +
    "corporate and commercial work, and premium albums — photographed in Coimbatore and across Tamil Nadu.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioIndexPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our work"
        title="Portfolio"
        intro="Five kinds of work, each with its own gallery. Everything here was shot and edited in-house."
        backdrop={PARALLAX_BACKDROP}
      />

      <section className="bg-[#141414] py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-6 px-5 sm:grid-cols-2 sm:px-10 lg:grid-cols-3">
          {CATEGORIES.map((category, i) => (
            <Reveal key={category.slug} delay={(i % 3) * 0.1}>
              <Link href={`/portfolio/${category.slug}`} className="group block h-full border border-white/10 transition-colors hover:border-[#ffd645]/50">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={category.cover}
                    alt={category.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-80 transition-all duration-[1.4s] ease-out group-hover:scale-105 group-hover:opacity-100"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <h2 className="text-sm font-light uppercase tracking-[0.25em] text-[#ffd645] sm:text-base">{category.title}</h2>
                  <p className="mt-4 text-[13px] leading-relaxed tracking-wide text-white/45">{category.text}</p>
                  <span className="mt-6 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-white/60 transition-colors group-hover:text-[#ffd645]">
                    View gallery <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
