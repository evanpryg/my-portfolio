import { credits } from "@/data/content";
import { ui } from "@/data/i18n";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import type { Lang } from "@/data/types";
import { Split } from "./Split";

export function Footer({ lang }: { lang: Lang }) {
  const t = ui[lang];

  return (
    <footer className="edge bg-ink pb-10 pt-16 text-bg">
      <a
        href={`mailto:${profile.email}`}
        data-reveal="split"
        className="display block text-[clamp(1.6rem,6.4vw,5.5rem)] break-words hover:text-accent"
      >
        <Split text={profile.email} />
      </a>

      <div className="mt-12 grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-3">
        <p className="max-w-[40ch] text-[length:var(--step-body)] text-bg/80">{t.footerNote}</p>

        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[length:var(--step-small)] sm:justify-center">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-accent">{s.label}</a>
            </li>
          ))}
        </ul>

        <div className="text-[length:var(--step-small)] text-bg/70 sm:text-right">
          <p>{profile.name} · Sidoarjo · {new Date().getFullYear()}</p>
          <p className="mt-3">{t.creditsLabel}</p>
          {credits.map((c) => (
            <p key={c.href} className="mt-1 leading-snug">
              <a href={c.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{c.text}</a>
            </p>
          ))}
        </div>
      </div>
    </footer>
  );
}
