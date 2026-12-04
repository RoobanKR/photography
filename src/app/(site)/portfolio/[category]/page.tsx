import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/website/PageHeader";
import PhotoGrid from "@/components/website/PhotoGrid";
import FilmStrip from "@/components/website/FilmStrip";
import CtaBand from "@/components/website/CtaBand";
import { CATEGORIES, STUDIO } from "@/components/website/content";
import { Reveal } from "@/components/website/effects";
import { eyebrow } from "@/components/website/theme";

type Params = { category: string };

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category: slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) return { title: "Portfolio" };
  /* Each category is its own page in search: the service, then the city — the
     way people type it ("candid wedding photography Coimbatore"). */
  return {
    title: `${category.title} in ${STUDIO.city}`,
    description: `${category.text} ${STUDIO.name}, ${STUDIO.city}, ${STUDIO.region}.`,
    alternates: { canonical: `/portfolio/${category.slug}` },
    openGraph: {
      title: `${category.title} in ${STUDIO.city} | ${STUDIO.name}`,
      description: category.text,
      url: `/portfolio/${category.slug}`,
      images: [{ url: category.cover, alt: `${category.title} by ${STUDIO.name}` }],
    },
  };
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const { category: slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) notFound();

  const others = CATEGORIES.filter((c) => c.slug !== category.slug);

  return (
    <>
      <PageHeader eyebrow="Portfolio" title={category.title} intro={category.intro} backdrop={category.cover} />

      <section className="bg-[#141414] py-14 sm:py-20">
        <div className="mx-auto max-w-[1300px] px-5 sm:px-10">
          <PhotoGrid images={category.gallery} alt={`${category.title} in ${STUDIO.city}`} />
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/book"
            className="group inline-flex items-center gap-3 bg-[#ffd645] px-10 py-4 text-[11px] uppercase tracking-[0.4em] text-[#141414] transition-colors hover:bg-[#deb7a6]"
          >
            Book now <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* A drifting strip, then links to the other categories */}
      <section className="overflow-hidden border-t border-white/10 bg-[#141414] py-14 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-5 text-center sm:px-10">
          <Reveal>
            <p className={`${eyebrow} text-[#ffd645]`}>Also from the studio</p>
          </Reveal>
        </div>

        <div className="mt-10">
          <FilmStrip images={others.flatMap((c) => c.strip.slice(0, 2))} />
        </div>

        <div className="mx-auto mt-12 flex max-w-[1400px] flex-wrap justify-center gap-x-8 gap-y-4 px-5 sm:px-10">
          {others.map((other) => (
            <Link
              key={other.slug}
              href={`/portfolio/${other.slug}`}
              className="text-[11px] uppercase tracking-[0.3em] text-white/60 transition-colors hover:text-[#ffd645]"
            >
              {other.short}
            </Link>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
