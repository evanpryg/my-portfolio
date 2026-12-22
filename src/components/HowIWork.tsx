"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { steps } from "@/data/content";
import { ui } from "@/data/i18n";
import type { Lang } from "@/data/types";
import { cn } from "@/lib/utils";
import { Split } from "./Split";

/** The step's own sequence, drawn as a small flow of nodes. */
function Flow({ labels }: { labels: string[] }) {
  return (
    <ol className="mt-8 space-y-0">
      {labels.map((l, i) => (
        <li key={l} style={{ animationDelay: `${120 + i * 80}ms` }} className="flex animate-[step-in_0.5s_var(--ease)_both] items-start gap-3">
          <span className="flex flex-col items-center self-stretch">
            <span className={cn("mt-1.5 size-2.5 shrink-0 rounded-full", i === labels.length - 1 ? "bg-accent" : "border-2 border-accent bg-bg")} />
            {i < labels.length - 1 && <span className="my-1 w-0.5 flex-1 bg-accent/30" />}
          </span>
          <span className={cn("pb-4 text-[length:var(--step-small)]", i === labels.length - 1 ? "font-semibold text-ink" : "text-muted")}>
            {l}
          </span>
        </li>
      ))}
    </ol>
  );
}

export function HowIWork({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const [at, setAt] = useState(0);
  const step = steps[at]!;
  const walk = useRef<HTMLElement>(null);

  /** How far the section can scroll while held in place. Zero where it is not. */
  const travel = () => {
    const el = walk.current;
    const stage = el?.firstElementChild as HTMLElement | null;
    return el && stage && getComputedStyle(stage).position === "sticky" ? el.offsetHeight - stage.offsetHeight : 0;
  };

  useEffect(() => {
    const onScroll = () => {
      const room = travel();
      if (room <= 0) return;
      const done = 64 - walk.current!.getBoundingClientRect().top;
      if (done < 0 || done > room) return;
      setAt(Math.min(steps.length - 1, Math.floor((done / room) * steps.length)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const pick = (i: number) => {
    setAt(i);
    const room = travel();
    if (room <= 0) return;
    // Land in the middle of the step's share, so the scroll agrees with the click.
    const top = walk.current!.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top: top + ((i + 0.5) / steps.length) * room, behavior: "instant" });
  };

  return (
    <section id="how" ref={walk} style={{ "--n": steps.length } as React.CSSProperties} className="walk scroll-mt-16 bg-surface">
      <div className="walk-stage edge py-16 sm:py-24 lg:py-12">
        <h2 data-reveal="split" className="display text-[length:var(--step-head)]"><Split text={t.howTitle} /></h2>
        <span aria-hidden className="mt-3 block h-[3px] w-20 bg-accent" />

        {/* Keyed on the step, so each change replays the entrance. */}
        <div key={at} className="mt-12 grid gap-8 lg:mt-10 lg:min-h-[21rem] sm:grid-cols-12">
          <div className="order-2 sm:order-1 sm:col-span-4">
            <p className="display flex items-start gap-1.5 leading-[0.85] text-accent">
              <span className="animate-[step-in_0.5s_var(--ease)_both] text-[clamp(3.5rem,9vw,8rem)]">{String(at + 1).padStart(2, "0")}</span>
              <span className="mt-2 text-[length:var(--step-body)] font-medium text-muted">
                / {String(steps.length).padStart(2, "0")}
              </span>
            </p>
            <Flow labels={step.flow[lang]} />
          </div>

          <div className="order-1 sm:order-2 sm:col-span-8">
            <h3 className="split-now display text-[length:var(--step-section)]"><Split text={step.title[lang]} /></h3>
            <p className="mt-5 max-w-[62ch] animate-[step-in_0.6s_var(--ease)_0.15s_both] text-[length:var(--step-body)] leading-[1.7] text-muted">{step.detail[lang]}</p>
          </div>
        </div>

        {/* Stepper with a progress line that follows the active step. */}
        {/* The link lives here, not above a heading where it reads as a label. */}
        <div className="mt-14 flex flex-wrap lg:mt-8 items-baseline justify-between gap-4">
          <p className="text-[length:var(--step-small)] text-muted">{t.howPick}</p>
          <a href="#contributions" className="inline-flex min-h-11 items-center gap-1.5 text-[length:var(--step-small)] font-semibold hover:text-accent">
            {t.howSkip}
            <ArrowDown size={15} />
          </a>
        </div>
        <ol className="mt-1 grid gap-x-6 gap-y-2 sm:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title.en}>
              <button
                type="button"
                onClick={() => pick(i)}
                aria-current={i === at ? "step" : undefined}
                className="group w-full text-left"
              >
                <span className="block h-[3px] w-full overflow-hidden bg-surface-2">
                  <span
                    className={cn(
                      "block h-full origin-left bg-accent transition-transform duration-500",
                      i <= at ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </span>
                <span className="flex min-h-12 items-center gap-2.5 pt-3 text-[length:var(--step-small)]">
                  <span className={cn("tabular-nums", i === at ? "text-accent" : "text-muted")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={cn("font-semibold transition-colors", i === at ? "text-ink" : "text-muted group-hover:text-ink")}>
                    {s.title[lang]}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
