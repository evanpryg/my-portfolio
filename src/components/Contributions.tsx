import { ui } from "@/data/i18n";
import { profile } from "@/data/profile";
import { getContributions } from "@/lib/contributions";
import type { Lang } from "@/data/types";
import { Split } from "./Split";

/** Five steps from the page tint to the accent, as GitHub's own scale reads. */
const LEVEL = [
  "bg-surface-2",
  "bg-accent/25",
  "bg-accent/50",
  "bg-accent/75",
  "bg-accent",
] as const;

const MONTHS = {
  id: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
} as const;

export async function Contributions({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const data = await getContributions();
  // GitHub slow or its markup changed: show nothing rather than an empty frame.
  if (!data) return null;

  // The calendar runs Sunday-first; build columns of seven.
  const weeks: (typeof data.days[number] | null)[][] = [];
  let week: (typeof data.days[number] | null)[] = [];
  const firstDay = new Date(data.days[0]!.date).getUTCDay();
  for (let i = 0; i < firstDay; i++) week.push(null);
  for (const d of data.days) {
    week.push(d);
    if (week.length === 7) { weeks.push(week); week = []; }
  }
  if (week.length) { while (week.length < 7) week.push(null); weeks.push(week); }

  // One label per month, above the week in which it starts.
  const monthAt = new Map<number, string>();
  let seen = -1;
  let lastLabel = -3;
  weeks.forEach((w, i) => {
    const first = w.find(Boolean);
    if (!first) return;
    const m = new Date(first.date).getUTCMonth();
    if (m === seen) return;
    seen = m;
    // Skip a label that would collide with the previous one.
    if (i - lastLabel < 3 || i > weeks.length - 3) return;
    monthAt.set(i, MONTHS[lang][m]!);
    lastLabel = i;
  });

  const cols = { gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` };

  const fmt = (iso: string) =>
    new Date(iso).toLocaleDateString(lang === "id" ? "id-ID" : "en-GB", {
      day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
    });

  return (
    <section id="contributions" className="edge scroll-mt-20 py-16 sm:py-24">
      <h2 data-reveal="split" className="display max-w-[14ch] text-[length:var(--step-head)]"><Split text={t.contribTitle} /></h2>
      <p data-reveal className="mt-5 max-w-[56ch] text-muted">{t.contribNote}</p>

      <div data-reveal="cells" dir="rtl" className="mt-10 overflow-x-auto rounded-2xl border border-surface-2 bg-bg p-5 sm:p-7">
        {/* Columns share the width, so the year fills the panel at any size. Where
            it scrolls (phones), `rtl` on the panel opens it on the latest weeks. */}
        <div dir="ltr" className="grid min-w-[42rem] grid-cols-[2.25rem_1fr] gap-x-2">
          <span />
          <div className="grid grid-rows-1 gap-[3px] text-[11px] text-muted" style={cols}>
            {weeks.map((_, i) => {
              const label = monthAt.get(i);
              return label ? (
                <span key={i} style={{ gridColumnStart: i + 1, gridRow: 1 }} className="whitespace-nowrap">
                  {label}
                </span>
              ) : null;
            })}
          </div>

          <div className="mt-1 grid grid-rows-7 gap-[3px] text-[11px] leading-none text-muted">
            {[0, 1, 2, 3, 4, 5, 6].map((d) => (
              <span key={d} className="self-center">
                {d === 1 ? t.dayMon : d === 3 ? t.dayWed : d === 5 ? t.dayFri : ""}
              </span>
            ))}
          </div>

          <div className="mt-1 grid grid-flow-col grid-rows-7 gap-[3px]" style={cols}>
            {weeks.flatMap((w, i) =>
              w.map((d, j) =>
                d ? (
                  <span
                    key={`${i}-${j}`}
                    data-cell
                    style={{ "--c": i } as React.CSSProperties}
                    className={`aspect-square w-full rounded-[2px] ${LEVEL[d.level]}`}
                    title={`${d.count} ${t.contribUnit} · ${fmt(d.date)}`}
                  />
                ) : (
                  <span key={`${i}-${j}`} className="aspect-square w-full" />
                ),
              ),
            )}
          </div>

          <span />
          <div className="mt-4 flex items-center justify-end gap-1.5 text-[11px] text-muted">
            <span className="mr-1">{t.contribLess}</span>
            {LEVEL.map((c, i) => <span key={i} className={`size-[11px] rounded-[2px] ${c}`} />)}
            <span className="ml-1">{t.contribMore}</span>
          </div>
        </div>
      </div>

      <p className="mt-5 text-[length:var(--step-small)] text-muted">
        <strong className="font-semibold text-ink">{data.total}</strong> {t.contribUnit}{" "}
        {t.contribBetween} {fmt(data.from)} – {fmt(data.to)}.{" "}
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline underline-offset-4">
          {t.contribSource}
        </a>
      </p>
    </section>
  );
}
