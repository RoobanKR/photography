"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { SERVICES, STUDIO } from "@/components/website/content";

/* No backend yet: the enquiry opens WhatsApp with everything filled in. */
export default function EnquiryForm({ defaultService }: { defaultService?: string }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    event: defaultService ?? SERVICES[0].title,
    location: "",
    message: "",
  });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hi ${STUDIO.name}, I'd like to book a shoot.`,
      `Name: ${form.name}`,
      form.phone && `Phone: ${form.phone}`,
      `Event: ${form.event}`,
      form.date && `Date: ${form.date}`,
      form.location && `Location: ${form.location}`,
      form.message && `Details: ${form.message}`,
    ].filter(Boolean);
    window.open(`https://wa.me/${STUDIO.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  };

  const label = "block text-[10px] uppercase tracking-[0.3em] text-white/45";
  const field =
    "mt-2 w-full border-0 border-b border-white/20 bg-transparent px-0 py-3 text-sm tracking-wide text-white placeholder:text-white/30 transition-colors focus:border-[#ffd645] focus:outline-none focus:ring-0";

  return (
    <form onSubmit={send} className="border border-white/10 bg-white/[0.03] p-6 sm:p-10">
      <p className="text-[10px] uppercase tracking-[0.45em] text-[#ffd645]">Let&apos;s create something beautiful</p>
      <h2 className="mt-4 text-xl font-light uppercase tracking-[0.2em] text-white sm:text-2xl">Tell us about your shoot</h2>
      <p className="mt-3 text-sm leading-relaxed tracking-wide text-white/50">
        Share a few details and we&apos;ll come back to you with a customised quote.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="eq-name">
            Name *
          </label>
          <input id="eq-name" required value={form.name} onChange={set("name")} placeholder="Your name" className={field} />
        </div>
        <div>
          <label className={label} htmlFor="eq-service">
            Type of service *
          </label>
          <select id="eq-service" value={form.event} onChange={set("event")} className={`${field} [&>option]:bg-[#1a1a1a] [&>option]:text-white`}>
            {SERVICES.map((s) => (
              <option key={s.slug}>{s.title}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="eq-phone">
            Contact number
          </label>
          <input id="eq-phone" type="tel" value={form.phone} onChange={set("phone")} placeholder="+91 00000 00000" className={field} />
        </div>
        <div>
          <label className={label} htmlFor="eq-date">
            Preferred shoot date
          </label>
          <input id="eq-date" type="date" value={form.date} onChange={set("date")} className={`${field} [color-scheme:dark]`} />
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="eq-location">
            Shoot location
          </label>
          <input id="eq-location" value={form.location} onChange={set("location")} placeholder="City / venue" className={field} />
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="eq-message">
            Tell us more about your requirement
          </label>
          <textarea
            id="eq-message"
            rows={3}
            value={form.message}
            onChange={set("message")}
            placeholder="Guest count, the events you need covered, anything else"
            className={`${field} resize-none`}
          />
        </div>
      </div>

      <button
        type="submit"
        className="group mt-10 inline-flex items-center gap-4 bg-[#ffd645] px-10 py-4 text-[11px] uppercase tracking-[0.4em] text-[#141414] transition-colors hover:bg-[#deb7a6]"
      >
        Send enquiry <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
      <p className="mt-4 text-[11px] tracking-wide text-white/35">This opens WhatsApp with your details already filled in.</p>
    </form>
  );
}
