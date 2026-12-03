"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Facebook, Instagram, Minus, Plus, X } from "lucide-react";
import { useScrolled, useSignedIn } from "@/components/website/clientState";
import { SITE_NAV, STUDIO, type NavItem } from "@/components/website/content";
import { EASE } from "@/components/website/theme";

/* The base site's header: a small wordmark, the site title centred, a centred
   row of pages beneath it with one drop-down, and socials on the right. Below
   the `lg` breakpoint the row collapses into a full-screen menu. */

function isActive(pathname: string, item: NavItem) {
  if (item.href === "/") return pathname === "/";
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled(40);
  const signedIn = useSignedIn();

  // Lock page scroll while the menu is open; Escape closes it
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    if (menuOpen) window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);


  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled ? "border-b border-white/10 bg-[#141414]/95 backdrop-blur-md" : "bg-gradient-to-b from-[#141414]/90 to-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
          {/* --- top row: wordmark, socials, mobile menu button --- */}
          <div className={`flex items-center justify-between transition-all duration-500 ${scrolled ? "py-3" : "py-4 lg:py-6"}`}>
            <Link href="/" className="flex items-center gap-3 sm:gap-4">
              {/* The mark is decoration next to the name, so it carries no alt text. */}
              <img
                src="/brand/mc-mark.png"
                alt=""
                className={`shrink-0 transition-all duration-500 ${scrolled ? "h-10 w-10 sm:h-12 sm:w-12" : "h-11 w-11 sm:h-16 sm:w-16"}`}
              />
              <span className="flex max-w-[12.5rem] flex-col leading-none sm:max-w-none">
                <span className="text-[17px] font-light leading-[1.3] tracking-[0.14em] text-[#ffd645] sm:text-xl sm:tracking-[0.2em] lg:text-2xl">
                  {STUDIO.name}
                </span>
                <span className="mt-1.5 text-[9px] uppercase tracking-[0.35em] text-white/50 sm:text-[8px] sm:tracking-[0.5em]">{STUDIO.tagline}</span>
              </span>
            </Link>

            <div className="hidden items-center gap-4 lg:flex">
              <HeaderSocial href={STUDIO.instagram} label="Instagram">
                <Instagram className="h-3.5 w-3.5" />
              </HeaderSocial>
              <HeaderSocial href={STUDIO.facebook} label="Facebook">
                <Facebook className="h-3.5 w-3.5" />
              </HeaderSocial>
              {/* Only for signed-in staff — visitors never see a login link */}
              {signedIn && (
                <Link
                  href="/dashboard"
                  className="ml-2 text-[10px] uppercase tracking-[0.3em] text-white/60 transition-colors hover:text-[#ffd645]"
                >
                  Studio
                </Link>
              )}
            </div>

            <button
              onClick={() => setMenuOpen(true)}
              className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-white transition-colors hover:text-[#ffd645] lg:hidden"
            >
              Menu
              <span className="flex w-7 flex-col gap-[5px]">
                <span className="h-px w-full bg-current transition-all duration-300 group-hover:w-5" />
                <span className="h-px w-4 self-end bg-current transition-all duration-300 group-hover:w-full" />
              </span>
            </button>
          </div>

          {/* --- centred page row (desktop only) --- */}
          <nav className="hidden justify-center gap-1 border-t border-white/10 lg:flex">
            {SITE_NAV.map((item) => (
              <DesktopNavItem key={item.href} item={item} active={isActive(pathname, item)} pathname={pathname} />
            ))}
          </nav>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} pathname={pathname} signedIn={signedIn} />
    </>
  );
}

function HeaderSocial({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/60 transition-colors hover:border-[#ffd645] hover:text-[#ffd645]"
    >
      {children}
    </a>
  );
}

function DesktopNavItem({ item, active, pathname }: { item: NavItem; active: boolean; pathname: string }) {
  const [open, setOpen] = useState(false);

  if (!item.children) {
    return (
      <Link
        href={item.href}
        className={`px-5 py-4 text-[11px] uppercase tracking-[0.3em] transition-colors ${
          active ? "text-[#ffd645]" : "text-white/80 hover:text-[#ffd645]"
        }`}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <Link
        href={item.href}
        className={`flex items-center gap-2 px-5 py-4 text-[11px] uppercase tracking-[0.3em] transition-colors ${
          active ? "text-[#ffd645]" : "text-white/80 hover:text-[#ffd645]"
        }`}
      >
        {item.label}
        <ChevronDown className={`h-3 w-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </Link>

      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 border border-white/10 bg-[#1a1a1a]"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            {item.children.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                className={`block border-b border-white/10 px-6 py-4 text-[11px] uppercase tracking-[0.2em] transition-colors last:border-b-0 hover:bg-white/[0.04] hover:text-[#ffd645] ${
                  pathname === child.href ? "text-[#ffd645]" : "text-white/75"
                }`}
              >
                {child.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileMenu({
  open,
  onClose,
  pathname,
  signedIn,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
  signedIn: boolean;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 overflow-y-auto bg-[#141414] text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          <div className="mx-auto max-w-[700px] px-5 py-6 sm:px-10">
            <div className="flex items-center justify-between">
              <span className="max-w-[14rem] text-lg font-light leading-[1.3] tracking-[0.14em] text-[#ffd645]">{STUDIO.name}</span>
              <button onClick={onClose} className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-white/70 hover:text-white">
                Close <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-10 border-t border-white/10">
              {SITE_NAV.map((item, i) => {
                const active = isActive(pathname, item);
                const isOpen = expanded === item.href;
                return (
                  <motion.div
                    key={item.href}
                    className="border-b border-white/10"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 + i * 0.05, ease: EASE }}
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={`flex-1 py-5 text-xl font-light uppercase tracking-[0.3em] transition-colors ${
                          active ? "text-[#ffd645]" : "text-white hover:text-[#ffd645]"
                        }`}
                      >
                        {item.label}
                      </Link>
                      {item.children && (
                        <button
                          onClick={() => setExpanded(isOpen ? null : item.href)}
                          aria-label={isOpen ? `Collapse ${item.label}` : `Expand ${item.label}`}
                          className="p-3 text-white/60 hover:text-[#ffd645]"
                        >
                          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </button>
                      )}
                    </div>

                    <AnimatePresence>
                      {item.children && isOpen && (
                        <motion.div
                          className="overflow-hidden"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: EASE }}
                        >
                          <div className="border-t border-white/10 pb-3">
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={onClose}
                                className={`block py-3 pl-5 text-sm uppercase tracking-[0.25em] transition-colors ${
                                  pathname === child.href ? "text-[#ffd645]" : "text-white/65 hover:text-[#ffd645]"
                                }`}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </nav>

            <div className="mt-10 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.45em] text-white/40">Get in touch</p>
              <a href={`tel:${STUDIO.phone.replace(/\s/g, "")}`} className="block text-lg tracking-[0.15em] hover:text-[#ffd645]">
                {STUDIO.phone}
              </a>
              <a href={`mailto:${STUDIO.email}`} className="block text-lg tracking-[0.15em] hover:text-[#ffd645]">
                {STUDIO.email}
              </a>
              {signedIn && (
                <Link href="/dashboard" onClick={onClose} className="inline-block text-[11px] uppercase tracking-[0.3em] text-[#ffd645]">
                  Open studio
                </Link>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
