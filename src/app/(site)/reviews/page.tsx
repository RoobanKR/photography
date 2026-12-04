import type { Metadata } from "next";
import { Star } from "lucide-react";
import PageHeader from "@/components/website/PageHeader";
import CtaBand from "@/components/website/CtaBand";
import ReviewCard from "@/components/website/ReviewCard";
import { CONTACT_BACKDROP, GOOGLE_REVIEW_URL, REVIEWS, REVIEWS_BACKDROP, STUDIO } from "@/components/website/content";
import { Reveal } from "@/components/website/effects";
import { eyebrow, goldButton } from "@/components/website/theme";

export const metadata: Metadata = {
  title: "Client Reviews",
  description: `What couples and families in ${STUDIO.city} say after working with ${STUDIO.name}.`,
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  const average = REVIEWS.reduce((total, r) => total + r.rating, 0) / REVIEWS.length;

  return (
    <>
      <PageHeader
        eyebrow="Kind words"
        title="Reviews"
        intro="Every review below was left by a family we photographed. If we covered your event, we would be glad to hear how it went."
        backdrop={CONTACT_BACKDROP}
      />

      <section className="relative overflow-hidden bg-[#141414] py-16 text-white sm:py-24">
        {/* Marigold hangings behind the cards — decoration rather than faces, so
            nothing in the photo competes with the quotes sitting on top of it. */}
        <img src={REVIEWS_BACKDROP} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div aria-hidden className="absolute inset-0 bg-[#141414]/70" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#141414] via-transparent to-[#141414]" />

        <div className="relative mx-auto max-w-[1300px] px-5 sm:px-10">
          {/* Score on the left, the button to leave a new review on the right. */}
          <Reveal>
            <div className="flex flex-col items-center gap-8 border-b border-white/10 pb-12 text-center sm:flex-row sm:justify-between sm:text-left">
              <div className="flex items-center gap-5">
                <span className="text-5xl font-light leading-none text-[#ffd645]">{average.toFixed(1)}</span>
                <span>
                  <span className="flex items-center gap-1.5" role="img" aria-label={`${average.toFixed(1)} out of 5 stars`}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        aria-hidden
                        className={`h-4 w-4 ${i < Math.round(average) ? "fill-[#ffd645] text-[#ffd645]" : "fill-transparent text-white/20"}`}
                      />
                    ))}
                  </span>
                  <span className={`${eyebrow} mt-2 block text-white/40`}>
                    {REVIEWS.length} reviews
                  </span>
                </span>
              </div>

              <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noreferrer noopener" className={goldButton}>
                Write a review
              </a>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {REVIEWS.map((review, i) => (
              <Reveal key={review.name} delay={(i % 3) * 0.1}>
                <ReviewCard review={review} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <p className="mx-auto mt-14 max-w-xl text-center text-sm leading-[2] tracking-wide text-white/40">
              Reviews open on Google, so you can read the rest of them there and leave your own.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand label="Work with us" title="Let's tell your story" />
    </>
  );
}
