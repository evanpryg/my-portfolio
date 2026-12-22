import { ui } from "@/data/i18n";
import { profile } from "@/data/profile";
import type { Lang } from "@/data/types";

/** A band of one repeated invitation, with the action set into the line. */
export function Marquee({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const unit = (
    <span className="flex shrink-0 items-center gap-7 pr-7">
      <span className="display text-[length:var(--step-head)]">{t.marquee}</span>
      <span className="rounded-full bg-ink px-5 py-2 text-[length:var(--step-lead)] font-semibold text-bg">
        {t.marqueeCta}
      </span>
    </span>
  );

  return (
    <a
      href={`mailto:${profile.email}`}
      aria-label={`${t.marquee} ${t.marqueeCta}`}
      className="marquee block overflow-hidden border-y border-surface-2 py-5 sm:py-7"
    >
      <span aria-hidden className="marquee-track">
        {/* Twice, so one full translation loops without a seam. */}
        {unit}{unit}{unit}{unit}
      </span>
    </a>
  );
}
