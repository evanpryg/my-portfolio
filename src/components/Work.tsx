"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { categories } from "@/data/categories";
import { projectPath, ui } from "@/data/i18n";
import { featuredProjects, projects } from "@/data/projects";
import type { CategoryKey, Lang } from "@/data/types";
import { cn } from "@/lib/utils";
import { ProjectCover } from "./ProjectCover";
import { Reveal } from "./Reveal";
import { StatusBadge } from "./StatusBadge";

const PREVIEW = 4;

export function Work({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const [filter, setFilter] = useState<CategoryKey | "all">("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<CategoryKey[]>([]);

  const q = query.trim().toLowerCase();
  const matches = projects.filter(
    (p) => !q || [p.name, p.summary[lang], ...p.technologies].join(" ").toLowerCase().includes(q),
  );
  const groups = categories
    .filter((c) => filter === "all" || c.key === filter)
    .map((c) => ({ ...c, items: matches.filter((p) => p.category === c.key) }))
    .filter((c) => c.items.length > 0);

  const chip = (key: CategoryKey | "all", label: string, count: number) => (
    <button
      key={key}
      type="button"
      onClick={() => setFilter(key)}
      aria-pressed={filter === key}
      className={cn(
        "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors",
        filter === key ? "border-accent/60 bg-accent/15 text-primary" : "border-line bg-surface/50 text-secondary hover:text-primary",
      )}
    >
      {label} <span className="ml-1 text-xs tabular-nums opacity-70">{count}</span>
    </button>
  );

  return (
    <>
      <h3 className="eyebrow">{t.featured}</h3>
      <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={(i % 3) * 0.06}>
            <Link
              href={projectPath(lang, p.slug)}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/50 transition-all duration-500 hover:-translate-y-1 hover:border-accent/50 hover:bg-surface"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-base">
                <ProjectCover project={p} lang={lang} priority={i < 3} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" />
                <StatusBadge status={p.status} lang={lang} className="absolute left-3 top-3" />
              </div>
              <div className="flex-1 p-5 sm:p-6">
                <h4 className="text-lg font-semibold tracking-[-0.01em] group-hover:text-accent">{p.name}</h4>
                <p className="mt-2 text-sm leading-relaxed text-secondary">{p.summary[lang]}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </ul>

      <div className="mt-16">
        <h3 className="eyebrow">{t.all}</h3>
        <div className="mt-5 flex flex-wrap gap-2">
          {chip("all", t.allFilter, matches.length)}
          {categories.map((c) => chip(c.key, c.name[lang], matches.filter((p) => p.category === c.key).length))}
        </div>
        <div className="relative mt-3 max-w-sm">
          <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-secondary" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search}
            aria-label={t.searchLabel}
            className="min-h-11 w-full rounded-full border border-line bg-surface/50 pl-11 pr-4 text-[1rem] text-primary placeholder:text-secondary focus:border-accent/60 sm:text-sm"
          />
        </div>

        {groups.length === 0 && <p className="mt-10 text-sm text-secondary">{t.empty}</p>}

        {groups.map((g) => {
          // A chosen category or a search shows everything.
          const expanded = open.includes(g.key) || filter !== "all" || q !== "";
          return (
            <section key={g.key} className="mt-10 border-t border-line pt-8">
              <h4 className="text-xl font-semibold tracking-[-0.01em]">
                {g.name[lang]} <span className="text-sm font-medium text-secondary">({g.items.length})</span>
              </h4>
              <p className="mt-1 text-sm text-secondary">{g.blurb[lang]}</p>
              <ul className="mt-4 grid gap-3 md:grid-cols-2">
                {g.items.map((p, i) => (
                  <li key={p.slug} className={cn(!expanded && i >= PREVIEW && "hidden")}>
                    <Link
                      href={projectPath(lang, p.slug)}
                      className="group flex h-full items-start gap-4 rounded-xl border border-line bg-surface/40 p-4 transition-colors hover:border-accent/50 hover:bg-surface"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block text-[1rem] font-semibold group-hover:text-accent">{p.name}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-secondary">{p.summary[lang]}</span>
                      </span>
                      <ArrowRight size={16} className="mt-1 shrink-0 text-secondary group-hover:text-accent" />
                    </Link>
                  </li>
                ))}
              </ul>
              {g.items.length > PREVIEW && filter === "all" && q === "" && (
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpen((v) => (v.includes(g.key) ? v.filter((k) => k !== g.key) : [...v, g.key]))}
                  className="mt-3 min-h-11 text-sm font-semibold text-accent"
                >
                  {expanded ? t.showLess : `${t.showAll} (${g.items.length})`}
                </button>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
