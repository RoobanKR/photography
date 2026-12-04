import type { MetadataRoute } from "next";
import { SITE_URL } from "@/components/website/content";

/* Served at /robots.txt. The public website is open to every crawler; the
   studio's own dashboard, the login and the clients' private galleries are
   not — they are behind a password anyway, but a crawler should not be
   asking for them or listing them in search results. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/login", "/dashboard", "/bookings", "/events", "/users", "/analytics", "/storage", "/event/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
