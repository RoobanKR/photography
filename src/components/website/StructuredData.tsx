import { CATEGORIES, GOOGLE_REVIEW_URL, SITE_URL, STUDIO } from "@/components/website/content";

/* The machine-readable version of who the studio is, for Google's knowledge
   panel and the local pack. A LocalBusiness block with the city, the phone
   number, the service area and the links that prove the same business owns
   the Google listing and the social profiles, plus the services it offers and
   the site's own structure.

   Deliberately NOT here: aggregateRating. Google wants a star rating in
   structured data to match reviews shown on the page, and the quotes on
   /reviews are still placeholders. Add the rating once the real Google
   reviews are on the site — marking up invented ones is a manual-action
   risk, not just a white lie. */

const id = (path: string) => `${SITE_URL}${path}`;

export default function StructuredData() {
  const business = {
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": id("/#business"),
    name: STUDIO.name,
    alternateName: [STUDIO.short, `${STUDIO.name} ${STUDIO.city}`],
    url: SITE_URL,
    telephone: STUDIO.phone,
    email: STUDIO.email,
    description:
      `Wedding photography and film studio in ${STUDIO.city}, ${STUDIO.region}: candid and traditional ` +
      "wedding coverage, documentary wedding films, pre-wedding shoots, baby showers and naming days, " +
      "corporate events, commercial shoots and hand-designed premium albums.",
    image: [
      id("/studio/bride-red-ceremony-w2000.jpg"),
      id("/studio/couple-moonlight-w2000.jpg"),
      id("/studio/album-spread-bride-w2000.jpg"),
    ],
    logo: id("/brand/mc-logo.png"),
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    address: {
      "@type": "PostalAddress",
      addressLocality: STUDIO.city,
      addressRegion: STUDIO.region,
      addressCountry: STUDIO.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: STUDIO.geo.lat, longitude: STUDIO.geo.lng },
    areaServed: [
      { "@type": "City", name: STUDIO.city },
      { "@type": "State", name: STUDIO.region },
      { "@type": "Country", name: "India" },
    ],
    knowsLanguage: ["Tamil", "English"],
    sameAs: [STUDIO.instagram, STUDIO.facebook, GOOGLE_REVIEW_URL],
    hasMap: GOOGLE_REVIEW_URL,
    // Every service is a real page on the site, so each one can be found on its own.
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Photography and film services",
      itemListElement: CATEGORIES.map((c) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: c.title,
          description: c.text,
          serviceType: c.short,
          url: id(`/portfolio/${c.slug}`),
          areaServed: { "@type": "City", name: STUDIO.city },
          provider: { "@id": id("/#business") },
        },
      })),
    },
  };

  const website = {
    "@type": "WebSite",
    "@id": id("/#website"),
    url: SITE_URL,
    name: STUDIO.name,
    inLanguage: "en-IN",
    publisher: { "@id": id("/#business") },
  };

  const graph = { "@context": "https://schema.org", "@graph": [business, website] };

  return (
    <script
      type="application/ld+json"
      // The object is ours, not user input; JSON.stringify keeps it valid either way.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
