"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { steps } from "@/data/content";
import { ui } from "@/data/i18n";
import type { Lang } from "@/data/types";
import { cn } from "@/lib/utils";

/** The step's own sequence, drawn as a small flow of nodes. */
function Flow({ labels }: { labels: string[] }) {
  return (
    <ol className="mt-8 space-y-0">
      {labels.map((l, i) => (
        <li key={l} className="flex items-start gap-3">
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

  return (
    <section id="how" className="scroll-mt-20 bg-surface py-16 sm:py-24">
      <div className="edge">
        <h2 className="display text-[length:var(--step-section)]">{t.howTitle}</h2>
        <span aria-hidden className="mt-3 block h-[3px] w-20 bg-accent" />

        {/* Keyed on the step, so each change replays the entrance. */}
        <div key={at} className="mt-12 grid animate-[step-in_0.45s_cubic-bezier(0.22,1,0.36,1)_both] gap-8 sm:grid-cols-12">
          <div className="order-2 sm:order-1 sm:col-span-4">
            <p className="display flex items-start gap-1.5 leading-[0.85] text-accent">
              <span className="text-[clamp(3.5rem,9vw,8rem)]">{String(at + 1).padStart(2, "0")}</span>
              <span className="mt-2 text-[length:var(--step-body)] font-medium text-muted">
                / {String(steps.length).padStart(2, "0")}
              </span>
            </p>
            <Flow labels={step.flow[lang]} />
          </div>

          <div className="order-1 sm:order-2 sm:col-span-8">
            <h3 className="display text-[length:var(--step-section)]">{step.title[lang]}</h3>
            <p className="mt-5 max-w-[62ch] text-[length:var(--step-body)] leading-[1.7] text-muted">{step.detail[lang]}</p>
          </div>
        </div>

        {/* Stepper with a progress line that follows the active step. */}
        {/* The link lives here, not above a heading where it reads as a label. */}
        <div className="mt-14 flex flex-wrap items-baseline justify-between gap-4">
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
                onClick={() => setAt(i)}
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
