import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ui } from "@/data/i18n";
import { profile } from "@/data/profile";
import type { Lang } from "@/data/types";

/** The name runs edge to edge; the portrait stands in front of it. */
export function Hero({ lang }: { lang: Lang }) {
  const t = ui[lang];

  return (
    <section className="edge pb-16 pt-8 sm:pb-20 sm:pt-12">
      <p data-reveal className="display mx-auto max-w-[22ch] text-center text-[length:var(--step-lead)]">
        {t.heroTop1}
        <br />
        {t.heroTop2}
      </p>

      <div className="relative mt-6 pt-[clamp(3rem,9.5vw,9rem)] sm:mt-8">
        <h1 className="wordmark text-center">
          {profile.shortName.toUpperCase()}
          <span className="sr-only"> — {profile.roles[lang].join(", ")}</span>
        </h1>
        <Image
          src="/assets/portrait-hero.png"
          alt={`Portrait of ${profile.name}`}
          width={1000}
          height={1126}
          priority
          sizes="(min-width:1024px) 20rem, (min-width:640px) 15rem, 9rem"
          className="pointer-events-none absolute bottom-0 left-1/2 h-[clamp(5.75rem,19vw,18rem)] w-auto -translate-x-1/2 select-none"
        />
      </div>

      <p data-reveal className="mx-auto mt-6 max-w-[52ch] text-center text-[length:var(--step-body)] text-muted">
        {t.heroNote}
      </p>

      <div data-reveal className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
        <a
          href="#projects"
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-[length:var(--step-small)] font-semibold text-bg transition-colors hover:bg-accent"
        >
          {t.heroAction}
          <ArrowDown size={15} />
        </a>
        {profile.cv ? (
          <a href={profile.cv} download className="inline-flex min-h-12 items-center gap-1.5 text-[length:var(--step-small)] font-semibold underline underline-offset-4 hover:text-accent">
            {t.cv}
          </a>
        ) : null}
        <a href="#contact" className="inline-flex min-h-12 items-center gap-1.5 text-[length:var(--step-small)] font-semibold underline underline-offset-4 hover:text-accent">
          {t.connect}
          <ArrowUpRight size={14} />
        </a>
      </div>
    </section>
  );
}
