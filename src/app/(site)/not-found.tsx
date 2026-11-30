import Link from "next/link";
import { SITE_NAV } from "@/components/website/content";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 py-32 text-center">
      <p className="text-[11px] font-light uppercase tracking-[0.45em] text-[#ffd645]">404</p>
      <h1 className="mt-6 text-2xl font-light uppercase tracking-[0.2em] text-white sm:text-4xl sm:tracking-[0.3em]">
        Page not found
      </h1>
      <span className="mt-7 block h-px w-24 bg-[#ffd645]/70" />
      <p className="mt-8 max-w-md text-sm leading-[2] tracking-wide text-white/50">
        That page has moved or never existed. Here is everything else on the site.
      </p>

      <nav className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3">
        {SITE_NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-[11px] uppercase tracking-[0.3em] text-white/60 transition-colors hover:text-[#ffd645]"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </section>
  );
}
