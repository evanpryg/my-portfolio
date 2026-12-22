"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { categories } from "@/data/categories";
import { projectPath, ui } from "@/data/i18n";
import { projects } from "@/data/projects";
import type { CategoryKey, Lang } from "@/data/types";

const LETTERS = ["A", "B", "C", "D", "E", "F"];

/**
 * The live thing. Evan wrote an optical-mark scanner that reads shaded
 * bubbles off exam answer sheets; here the same answer row filters his work.
 *
 * Without JavaScript every group still renders under its own heading, so the
 * index is complete and readable; the bubbles only narrow it.
 */
export function AnswerSheet({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const name = useId();
  const [picked, setPicked] = useState<CategoryKey | "all">("all");

  const options: { key: CategoryKey | "all"; label: string }[] = [
    { key: "all", label: t.sheetAll },
    ...categories.map((c) => ({ key: c.key as CategoryKey | "all", label: c.name[lang] })),
  ];

  const groups = categories
    .filter((c) => picked === "all" || c.key === picked)
    .map((c) => ({ ...c, items: projects.filter((p) => p.category === c.key) }));

  return (
    <>
      {/* The answer row. */}
      <fieldset data-reveal className="mt-8 bg-surface px-4 py-5 sm:px-6">
        <legend className="px-1 text-[length:var(--step-small)] text-muted">{t.sheetLegend}</legend>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {options.map((o, i) => {
            const id = `${name}-${o.key}`;
            const on = picked === o.key;
            return (
              <div key={o.key} className="flex items-center">
                <input
                  type="radio" id={id} name={name} value={o.key} checked={on}
                  onChange={() => setPicked(o.key)}
                  className="peer sr-only"
                />
                <label
                  htmlFor={id}
                  className="flex min-h-11 cursor-pointer items-center gap-2.5 text-[length:var(--step-small)] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-accent"
                >
                  <span
                    aria-hidden
                    className={`grid size-7 shrink-0 place-items-center rounded-full border border-ink text-[length:var(--step-small)] transition-colors duration-150 ${
                      on ? "bg-ink text-bg" : "text-muted"
                    }`}
                  >
                    {LETTERS[i]}
                  </span>
                  <span className={on ? "text-ink" : "text-muted"}>{o.label}</span>
                </label>
              </div>
            );
          })}
        </div>
      </fieldset>

      {/* The line-up: one type size, fixed column starts, no rules. */}
      <div className="mt-12">
        {groups.map((g) => (
          <section key={g.key} aria-labelledby={`g-${g.key}`}>
            <h3
              id={`g-${g.key}`}
              className="sticky top-0 z-10 bg-bg py-3 text-[length:var(--row)] text-accent"
            >
              {g.name[lang]}
            </h3>
            <ul>
              {g.items.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={projectPath(lang, p.slug)}
                    className="group grid gap-x-6 gap-y-1 py-2.5 text-[length:var(--row)] leading-[1.35] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)_minmax(0,0.42fr)]"
                  >
                    <span className="group-hover:text-accent">{p.name}</span>
                    <span className="text-[length:var(--rowsub)] lg:text-[length:var(--row)]">
                      {p.summary[lang]}
                    </span>
                    <span className="text-[length:var(--step-body)] text-muted lg:text-right">
                      {t.status[p.status]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
