import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import PageHeader from "@/components/website/PageHeader";
import EnquiryForm from "@/components/website/EnquiryForm";
import { CONTACT_BACKDROP, STUDIO } from "@/components/website/content";
import { Reveal } from "@/components/website/effects";
import { eyebrow } from "@/components/website/theme";

export const metadata: Metadata = {
  title: "Book now",
  description: `Check availability with ${STUDIO.name} and get a customised quote for your shoot.`,
};

export default function BookPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Book Now"
        intro="Tell us your date and venue. We'll check availability and share our packages the same day."
        backdrop={CONTACT_BACKDROP}
      />

      <section className="bg-[#141414] py-16 text-white sm:py-24">
        <div className="mx-auto grid max-w-[1300px] gap-14 px-5 sm:px-10 lg:grid-cols-[0.8fr_1fr]">
          <div>
            <Reveal>
              <p className={`${eyebrow} text-[#ffd645]`}>Hey there</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 text-2xl font-light uppercase tracking-[0.2em] text-white sm:text-3xl">
                We appreciate your interest in our work
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-md text-sm leading-[2] tracking-wide text-white/55">
                Fill in the form and we&apos;ll send you a customised quote. The more you tell us about the day — the venues, the
                events, how many people — the closer the first quote will be.
              </p>
            </Reveal>

            <div className="mt-10 space-y-6">
              <Reveal delay={0.3}>
                <a href={`tel:${STUDIO.phone.replace(/\s/g, "")}`} className="group flex items-center gap-5">
                  <Phone className="h-5 w-5 shrink-0 text-[#ffd645]" />
                  <span className="text-lg tracking-[0.2em] transition-colors group-hover:text-[#ffd645]">{STUDIO.phone}</span>
                </a>
              </Reveal>
              <Reveal delay={0.4}>
                <a href={`mailto:${STUDIO.email}`} className="group flex items-center gap-5">
                  <Mail className="h-5 w-5 shrink-0 text-[#ffd645]" />
                  <span className="text-lg tracking-[0.2em] transition-colors group-hover:text-[#ffd645]">{STUDIO.email}</span>
                </a>
              </Reveal>
              <Reveal delay={0.5}>
                <div className="flex items-center gap-5">
                  <MapPin className="h-5 w-5 shrink-0 text-[#ffd645]" />
                  <span className="text-lg tracking-[0.2em]">{STUDIO.location}</span>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.2}>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
