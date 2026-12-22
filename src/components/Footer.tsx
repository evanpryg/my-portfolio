import { credits } from "@/data/content";
import { ui } from "@/data/i18n";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import type { Lang } from "@/data/types";

/** "Contact as the headline" — one saturated field, the address set large. */
export function Footer({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const [user, host] = profile.email.split("@");

  return (
    <footer className="edge flex min-h-[90svh] flex-col justify-between bg-accent py-10 text-accent-ink">
      <div data-reveal className="flex flex-wrap items-start justify-between gap-6 text-[length:var(--step-small)]">
        <p className="max-w-[44ch] text-[length:var(--step-body)] opacity-90">{t.footerNote}</p>
        <a href="#main" className="underline underline-offset-4">{t.backToTop}</a>
      </div>

      <a
        href={`mailto:${profile.email}`}
        data-reveal
        className="display mt-16 block text-[clamp(2rem,8.4vw,8rem)] leading-[0.95] hover:underline"
      >
        {user}
        <span className="block">@{host}</span>
      </a>

      <div className="mt-12 grid gap-6 text-[length:var(--step-small)] sm:grid-cols-3 sm:items-end">
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{s.label}</a>
            </li>
          ))}
        </ul>
        <div className="opacity-80 sm:text-center">
          <p>{t.creditsLabel}</p>
          {credits.map((c) => (
            <p key={c.href} className="mt-1 text-[length:var(--step-small)] leading-snug">
              <a href={c.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{c.text}</a>
            </p>
          ))}
        </div>
        <p className="opacity-80 sm:text-right">
          {profile.name} · Sidoarjo · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
