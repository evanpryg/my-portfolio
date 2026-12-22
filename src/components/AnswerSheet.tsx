"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { categories } from "@/data/categories";
import { projectPath, ui } from "@/data/i18n";
import { projects } from "@/data/projects";
import type { CategoryKey, Lang } from "@/data/types";
import { cn } from "@/lib/utils";

/**
 * The full index. Filtering is an enhancement: without JavaScript every
 * group still renders under its own heading, so nothing is unreachable.
 */
export function AnswerSheet({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const name = useId();
  const [picked, setPicked] = useState<CategoryKey | "all">("all");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const matches = projects.filter(
    (p) => !q || [p.name, p.summary[lang], ...p.technologies].join(" ").toLowerCase().includes(q),
  );
  const groups = categories
    .filter((c) => picked === "all" || c.key === picked)
    .map((c) => ({ ...c, items: matches.filter((p) => p.category === c.key) }))
    .filter((c) => c.items.length > 0);

  const options: { key: CategoryKey | "all"; label: string }[] = [
    { key: "all", label: t.sheetAll },
    ...categories.map((c) => ({ key: c.key as CategoryKey | "all", label: c.name[lang] })),
  ];

  return (
    <>
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label={t.sheetLegend} className="flex flex-wrap gap-2">
          {options.map((o) => {
            const id = `${name}-${o.key}`;
            const on = picked === o.key;
            return (
              <span key={o.key}>
                <input type="radio" id={id} name={name} checked={on} onChange={() => setPicked(o.key)} className="peer sr-only" />
                <label
                  htmlFor={id}
                  className={cn(
                    "flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-[length:var(--step-small)] font-semibold transition-colors",
                    "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent",
                    on ? "bg-ink text-bg" : "bg-surface text-muted hover:text-ink",
                  )}
                >
                  {o.label}
                  <span className={cn("tabular-nums", on ? "text-bg/70" : "text-muted/70")}>
                    {o.key === "all" ? matches.length : matches.filter((p) => p.category === o.key).length}
                  </span>
                </label>
              </span>
            );
          })}
        </div>

        <div className="relative lg:w-72">
          <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search}
            aria-label={t.searchLabel}
            className="min-h-11 w-full rounded-full bg-surface pl-11 pr-4 text-[length:var(--step-small)] text-ink placeholder:text-muted focus:outline-2 focus:-outline-offset-2 focus:outline-accent"
          />
        </div>
      </div>

      {groups.length === 0 && <p className="mt-12 text-muted">{t.empty}</p>}

      <div className="mt-10">
        {groups.map((g) => (
          <section key={g.key} aria-labelledby={`g-${g.key}`} className="mt-8 first:mt-0">
            <h3 id={`g-${g.key}`} className="display text-[length:var(--step-lead)]">
              {g.name[lang]}
              <span className="ml-2 text-[length:var(--step-small)] font-medium text-muted">{g.items.length}</span>
            </h3>
            <ul className="mt-3 border-t border-surface-2">
              {g.items.map((p) => (
                <li key={p.slug} className="border-b border-surface-2">
                  <Link
                    href={projectPath(lang, p.slug)}
                    className="group grid items-baseline gap-x-6 gap-y-1 py-3 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.35fr)_minmax(0,0.4fr)_auto]"
                  >
                    <span>
                      <span className="block text-[length:var(--step-lead)] font-semibold transition-colors group-hover:text-accent">
                        {p.name}
                      </span>
                      {p.technologies.length > 0 && (
                        <span className="mt-0.5 block text-[length:var(--step-small)] text-muted">
                          {p.technologies.slice(0, 3).join(", ")}
                        </span>
                      )}
                    </span>
                    <span className="text-[length:var(--step-body)] text-muted">{p.summary[lang]}</span>
                    <span className="text-[length:var(--step-small)] text-muted lg:text-right">{t.status[p.status]}</span>
                    <ArrowUpRight size={18} className="hidden shrink-0 text-muted transition-colors group-hover:text-accent lg:block" />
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
