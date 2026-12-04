"use client";

import Link from "next/link";
import { Facebook, Instagram } from "lucide-react";
import { useSignedIn } from "@/components/website/clientState";
import { SITE_NAV, STUDIO } from "@/components/website/content";

export default function SiteFooter() {
  const signedIn = useSignedIn();

  return (
    <footer className="border-t border-white/10 bg-[#111111] py-16 text-white/60">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-8 px-5 text-center sm:px-10">
        <Link href="/">
          {/* The full lockup here, mark and script together — there is room for it,
              and the studio name still appears in the line at the bottom. */}
          <img src="/brand/mc-logo.png" alt={STUDIO.name} className="mx-auto w-[200px] sm:w-[240px]" />
          <p className="mt-4 text-[9px] uppercase tracking-[0.4em] sm:tracking-[0.5em]">{STUDIO.tagline}</p>
        </Link>

        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-[10px] uppercase tracking-[0.35em]">
          {SITE_NAV.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-white">
              {item.label}
            </Link>
          ))}
          {signedIn && (
            <Link href="/dashboard" className="text-[#ffd645] hover:text-white">
              Studio
            </Link>
          )}
        </nav>

        <div className="flex gap-4">
          <FooterSocial href={STUDIO.instagram} label="Instagram">
            <Instagram className="h-4 w-4" />
          </FooterSocial>
          <FooterSocial href={STUDIO.facebook} label="Facebook">
            <Facebook className="h-4 w-4" />
          </FooterSocial>
        </div>

        {/* Name, place and phone, spelled exactly as they are on the studio's
            Google listing. Search engines match the three against each other to
            decide a local business is real, so change them in all three places
            at once or not at all. */}
        <address className="max-w-xl text-xs not-italic leading-relaxed">
          {STUDIO.name} — wedding photography and films in {STUDIO.city}, {STUDIO.region}. Available across India.
          <br />
          <a href={`tel:${STUDIO.phone.replace(/\s/g, "")}`} className="hover:text-white">
            {STUDIO.phone}
          </a>
          {" · "}
          <a href={`mailto:${STUDIO.email}`} className="hover:text-white">
            {STUDIO.email}
          </a>
        </address>

        <p className="text-xs">
          © {new Date().getFullYear()} {STUDIO.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function FooterSocial({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-[#ffd645] hover:text-[#ffd645]"
    >
      {children}
    </a>
  );
}
