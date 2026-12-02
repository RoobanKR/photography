import { Star } from "lucide-react";
import type { Review } from "@/components/website/content";
import { eyebrow } from "@/components/website/theme";

/* Five stars, gold up to the rating and faint after it. The number is spelled out
   for screen readers, since a row of icons says nothing on its own. */
export function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-1.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden
          className={`h-3 w-3 ${i < rating ? "fill-[#ffd645] text-[#ffd645]" : "fill-transparent text-white/20"}`}
        />
      ))}
    </span>
  );
}

/* One review, used on both /reviews and the home page strip so the two cannot
   drift apart. `h-full` plus the flex column keeps every card in a row the same
   height however long the quote runs. */
export default function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="flex h-full flex-col border border-white/12 bg-[#171717]/90 p-6 backdrop-blur-sm">
      <Stars rating={review.rating} />
      <blockquote className="mt-5 flex-1 text-[13px] leading-[1.9] tracking-wide text-white/60">
        &ldquo;{review.text}&rdquo;
      </blockquote>
      <figcaption className="mt-6 border-t border-white/10 pt-4">
        <p className="text-xs font-light uppercase tracking-[0.25em] text-white">{review.name}</p>
        <p className={`${eyebrow} mt-2 text-[10px] text-white/35`}>{review.event}</p>
      </figcaption>
    </figure>
  );
}
