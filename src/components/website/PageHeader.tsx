import { LetterHeading, Reveal } from "@/components/website/effects";
import { display, eyebrow } from "@/components/website/theme";

/* Every inner page opens the way the base site's do: a centred title with a
   hairline rule under it and an optional paragraph of intro copy. */
export default function PageHeader({
  eyebrow: label,
  title,
  intro,
  backdrop,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  backdrop?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#141414]">
      {backdrop && (
        <>
          <img src={backdrop} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#141414]/80 via-[#141414]/70 to-[#141414]" />
        </>
      )}

      <div className="relative mx-auto max-w-[900px] px-5 pb-14 pt-36 text-center sm:px-10 sm:pb-20 sm:pt-48">
        {label && (
          <Reveal>
            <p className={`${eyebrow} text-[#ffd645]`}>{label}</p>
          </Reveal>
        )}
        <LetterHeading as="h1" text={title} className={`${display} mt-5 text-2xl text-white sm:text-4xl`} />
        <Reveal delay={0.2}>
          <span className="mx-auto mt-7 block h-px w-24 bg-[#ffd645]/70" />
        </Reveal>
        {intro && (
          <Reveal delay={0.3}>
            <p className="mx-auto mt-8 max-w-2xl text-sm leading-[2] tracking-wide text-white/55">{intro}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
