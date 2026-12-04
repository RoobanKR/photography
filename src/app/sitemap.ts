import type { MetadataRoute } from "next";
import { CATEGORIES, SITE_URL } from "@/components/website/content";

/* Served at /sitemap.xml. Every public page, nothing behind the login and no
   client gallery. Submit the address once in Google Search Console and this
   file keeps itself in step: a new portfolio category in content.ts appears
   here the next time the site is built. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (
    path: string,
    priority: number,
    changeFrequency: "weekly" | "monthly" = "monthly",
  ): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1, "weekly"),
    page("/portfolio", 0.9, "weekly"),
    ...CATEGORIES.map((c) => page(`/portfolio/${c.slug}`, 0.8, "weekly")),
    page("/plans", 0.8),
    page("/book", 0.8),
    page("/reviews", 0.7, "weekly"),
    page("/stories", 0.7),
    page("/about", 0.6),
  ];
}
