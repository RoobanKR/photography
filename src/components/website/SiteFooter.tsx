"use client";

import Link from "next/link";
import { Instagram, Youtube } from "lucide-react";
import { useSignedIn } from "@/components/website/clientState";
import { SITE_NAV, STUDIO } from "@/components/website/content";

export default function SiteFooter() {
  const signedIn = useSignedIn();

  return (
    <footer className="border-t border-white/10 bg-[#111111] py-16 text-white/60">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-8 px-5 text-center sm:px-10">
        <Link href="/">
          <p className="mx-auto max-w-[16rem] text-xl font-light leading-[1.4] tracking-[0.18em] text-[#deb7a6] sm:max-w-none sm:text-2xl sm:tracking-[0.22em] lg:text-3xl lg:tracking-[0.25em]">
            {STUDIO.name}
          </p>
          <p className="mt-3 text-[9px] uppercase tracking-[0.4em] sm:tracking-[0.5em]">{STUDIO.tagline}</p>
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
          <FooterSocial href={STUDIO.youtube} label="YouTube">
            <Youtube className="h-4 w-4" />
          </FooterSocial>
        </div>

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
