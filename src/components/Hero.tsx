import Link from "next/link";
import { ui } from "@/data/i18n";
import { profile } from "@/data/profile";
import type { Lang } from "@/data/types";

/**
 * "Name across the middle" — paper and ink, no picture. The four corners
 * carry everything else; the name holds the vertical centre on one line.
 */
export function Hero({ lang, otherHref }: { lang: Lang; otherHref: string }) {
  const t = ui[lang];
  const links = [
    { href: "#work", label: t.selected },
    { href: "#index", label: t.indexTitle },
    { href: "#record", label: t.recordTitle + " " + t.recordTitle2 },
  ];

  return (
    <section className="edge flex min-h-[74svh] flex-col justify-between gap-10 py-[var(--edge)] sm:min-h-[100svh] sm:gap-12">
      <div className="flex items-start justify-between gap-8">
        <div className="max-w-[36ch]">
          <p className="text-[length:var(--step-body)] leading-[1.35]">{t.heroNote}</p>
          <a
            href="#work"
            className="mt-5 inline-block bg-ink px-6 py-3 text-[length:var(--step-small)] text-bg transition-[background-color] duration-200 hover:bg-accent"
          >
            {t.heroAction}
          </a>
        </div>

        <nav aria-label="Primary" className="shrink-0 text-right text-[length:var(--step-small)]">
          <ul className="hidden gap-5 sm:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="underline-offset-4 hover:text-accent hover:underline">{l.label}</a>
              </li>
            ))}
          </ul>
          <Link
            href={otherHref}
            lang={lang === "id" ? "en" : "id"}
            aria-label={t.otherLabel}
            className="mt-0 inline-block underline-offset-4 hover:text-accent hover:underline sm:mt-3"
          >
            {t.other}
          </Link>
        </nav>
      </div>

      {/* The name, with the kind of work on its own line beneath it. */}
      <div>
        <h1 className="wordmark wordmark-scroll -ml-[0.055em]">{profile.shortName}</h1>
        <p className="mt-4 max-w-[36ch] text-[length:var(--step-body)] sm:mt-6">{t.heroPlace}</p>
      </div>

      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[length:var(--step-small)]">
        <li><a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-accent hover:underline">WhatsApp</a></li>
        <li><a href={profile.github} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-accent hover:underline">GitHub</a></li>
        <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-accent hover:underline">LinkedIn</a></li>
        <li><a href="#contact" className="underline-offset-4 hover:text-accent hover:underline">Email</a></li>
      </ul>
    </section>
  );
}
