"use client";

import { useState } from "react";
import { steps } from "@/data/content";
import { ui } from "@/data/i18n";
import type { Lang } from "@/data/types";
import { cn } from "@/lib/utils";

/** Four steps, one shown at a time, with the name ghosted behind. */
export function HowIWork({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const [at, setAt] = useState(0);
  const step = steps[at]!;

  return (
    <section id="how" className="scroll-mt-20 bg-surface py-16 sm:py-24">
      <div className="edge relative">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="display text-[length:var(--step-section)]">{t.howTitle}</h2>
        </div>

        <div data-reveal className="mt-12 grid gap-6 sm:grid-cols-12">
          <p className="display text-[clamp(3.5rem,9vw,8rem)] leading-[0.85] text-accent sm:col-span-3">
            {String(at + 1).padStart(2, "0")}
            <span className="ml-1 align-top text-[length:var(--step-body)] font-medium text-muted">/ {String(steps.length).padStart(2, "0")}</span>
          </p>
          <div className="sm:col-span-9">
            <h3 className="display text-[length:var(--step-section)]">{step.title[lang]}</h3>
            <p className="mt-4 max-w-[62ch] text-[length:var(--step-body)] leading-[1.7] text-muted">{step.detail[lang]}</p>
          </div>
        </div>

        <ul data-reveal className="mt-14 grid gap-px overflow-hidden rounded-lg bg-surface-2 sm:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title.en}>
              <button
                type="button"
                onClick={() => setAt(i)}
                aria-current={i === at}
                className={cn(
                  "flex min-h-14 w-full items-center gap-3 px-4 text-left text-[length:var(--step-small)] font-semibold transition-colors",
                  i === at ? "bg-bg text-ink" : "bg-surface text-muted hover:bg-bg/60 hover:text-ink",
                )}
              >
                <span className={cn("tabular-nums", i === at ? "text-accent" : "text-muted")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.title[lang]}
              </button>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
