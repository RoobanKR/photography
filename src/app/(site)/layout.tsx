import type { Metadata } from "next";
import SiteHeader from "@/components/website/SiteHeader";
import SiteFooter from "@/components/website/SiteFooter";
import FloatingButtons from "@/components/website/FloatingButtons";
import StructuredData from "@/components/website/StructuredData";
import { SEO_KEYWORDS, SITE_URL, STUDIO } from "@/components/website/content";

/* What a search engine and a shared link see on every page of the public site.
   Each page below adds its own title, description and canonical; whatever a
   page leaves out it inherits from here. The title template puts the studio
   name at the end of every tab and every search result, because the name
   itself is one of the things people search for. */
export const metadata: Metadata = {
  title: {
    default: `${STUDIO.name} | Wedding Photographers in ${STUDIO.city}`,
    template: `%s | ${STUDIO.name}`,
  },
  description:
    `${STUDIO.name} is a wedding photography and film studio in ${STUDIO.city}, ${STUDIO.region}. ` +
    "Candid and traditional wedding photography, documentary wedding films, pre-wedding shoots, " +
    "baby showers, corporate events and hand-designed premium albums.",
  keywords: SEO_KEYWORDS,
  applicationName: STUDIO.name,
  authors: [{ name: STUDIO.name, url: SITE_URL }],
  creator: STUDIO.name,
  publisher: STUDIO.name,
  alternates: { canonical: "/" },
  category: "Photography",
  openGraph: {
    type: "website",
    siteName: STUDIO.name,
    locale: "en_IN",
    url: SITE_URL,
    title: `${STUDIO.name} | Wedding Photographers in ${STUDIO.city}`,
    description:
      `Wedding photography, candid films and documentary wedding films in ${STUDIO.city}, ${STUDIO.region}.`,
    images: [
      {
        url: "/studio/bride-red-ceremony-w2000.jpg",
        width: 2000,
        height: 1333,
        alt: `A bride photographed by ${STUDIO.name} in ${STUDIO.city}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${STUDIO.name} | Wedding Photographers in ${STUDIO.city}`,
    description: `Wedding photography and films in ${STUDIO.city}, ${STUDIO.region}.`,
    images: ["/studio/bride-red-ceremony-w2000.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: true, address: true, email: true },
};

/* Shared chrome for every page of the public website. The studio app under
   (app)/ and /login keep their own layout and are untouched by this. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#141414] font-josefin font-light text-white/80 selection:bg-[#ffd645]/30">
      <StructuredData />
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
      <FloatingButtons />
    </div>
  );
}
