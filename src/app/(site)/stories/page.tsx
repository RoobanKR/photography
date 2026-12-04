import type { Metadata } from "next";
import PageHeader from "@/components/website/PageHeader";
import CtaBand from "@/components/website/CtaBand";
import { CONTACT_BACKDROP, STORIES } from "@/components/website/content";
import { Reveal, RevealImage } from "@/components/website/effects";
import { eyebrow } from "@/components/website/theme";

export const metadata: Metadata = {
  title: "Real Wedding Stories",
  description:
    "Weddings, receptions and pre-wedding shoots photographed across Coimbatore, Madurai, Chennai and Ooty.",
  alternates: { canonical: "/stories" },
};

export default function StoriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Love stories"
        title="Wedding Stories"
        intro="Live your magic — we will keep the memories. A few of the couples who let us be part of their day."
        backdrop={CONTACT_BACKDROP}
      />

      <section className="bg-[#141414] py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-10">
          <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
            {STORIES.map((story, i) => (
              <Reveal key={story.names} delay={(i % 2) * 0.15}>
                <article className="group">
                  <div className="-mx-5 overflow-hidden sm:mx-0">
                    <RevealImage
                      src={story.image}
                      alt={`${story.names} — ${story.place}`}
                      className="aspect-[4/3] w-full"
                      imgClassName="transition-transform duration-[1.6s] ease-out group-hover:scale-110"
                    />
                  </div>
                  <div className="mt-6 flex items-end justify-between gap-4">
                    <div>
                      <p className={`${eyebrow} text-white/40`}>{story.place}</p>
                      <h2 className="mt-3 text-2xl font-light uppercase tracking-[0.25em] text-white transition-colors group-hover:text-[#ffd645] sm:text-3xl">
                        {story.names}
                      </h2>
                    </div>
                    <span className="mb-2 h-px w-12 bg-white/25 transition-all duration-500 group-hover:w-20 group-hover:bg-[#ffd645]" />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand label="Your turn" title="Your story could be next" />
    </>
  );
}
