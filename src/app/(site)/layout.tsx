import type { Metadata } from "next";
import SiteHeader from "@/components/website/SiteHeader";
import SiteFooter from "@/components/website/SiteFooter";
import FloatingButtons from "@/components/website/FloatingButtons";
import { STUDIO } from "@/components/website/content";

export const metadata: Metadata = {
  title: {
    default: `${STUDIO.name} — ${STUDIO.tagline}`,
    template: `%s — ${STUDIO.name}`,
  },
  description:
    "Wedding photography and cinematography, candid films, corporate shoots, maternity and event coverage, and hand-designed premium albums.",
};

/* Shared chrome for every page of the public website. The studio app under
   (app)/ and /login keep their own layout and are untouched by this. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#141414] font-josefin font-light text-white/80 selection:bg-[#ffd645]/30">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
      <FloatingButtons />
    </div>
  );
}
