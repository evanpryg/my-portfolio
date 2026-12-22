"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import { categories } from "@/data/categories";
import { projectPath, ui } from "@/data/i18n";
import { featuredProjects, projects } from "@/data/projects";
import { profile } from "@/data/profile";
import type { CategoryKey, Lang } from "@/data/types";
import { cn } from "@/lib/utils";
import { Cover } from "./Cover";
import { Split } from "./Split";

type Tab = CategoryKey | "all" | "featured";

export function Projects({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const group = useId();
  const [tab, setTab] = useState<Tab>("all");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const featuredSlugs = new Set(featuredProjects.map((p) => p.slug));

  const shown = projects.filter((p) => {
    if (tab === "featured" && !featuredSlugs.has(p.slug)) return false;
    if (tab !== "all" && tab !== "featured" && p.category !== tab) return false;
    if (!q) return true;
    return [p.name, p.summary[lang], ...p.technologies].join(" ").toLowerCase().includes(q);
  });

  const count = (k: Tab) =>
    k === "all" ? projects.length
      : k === "featured" ? featuredProjects.length
      : projects.filter((p) => p.category === k).length;

  const tabs: { key: Tab; label: string }[] = [
    { key: "all", label: t.tabAll },
    { key: "featured", label: t.featured },
    ...categories.map((c) => ({ key: c.key as Tab, label: c.name[lang] })),
  ];

  return (
    <section id="projects" className="edge scroll-mt-20 py-16 sm:py-24">
      <div className="grid gap-6 sm:grid-cols-12 sm:items-start sm:gap-8">
        <h2 data-reveal="split" className="display text-[length:var(--step-head)] sm:col-span-7"><Split text={t.projectsTitle} /></h2>
        <div data-reveal className="sm:col-span-4 sm:col-start-9 sm:pt-3">
          <p className="text-muted">{t.projectsNote}</p>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent"
          >
            {t.viewGithub}
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>

      {/* Tabs and search */}
      <div className="mt-10 flex flex-col gap-4 border-b border-surface-2 pb-5 lg:flex-row lg:items-center lg:justify-between">
        <MotionConfig reducedMotion="user">
        <div role="group" aria-label={t.sheetLegend} className="-mx-1 flex flex-wrap gap-2 px-1">
          {tabs.map((o) => {
            const id = `${group}-${o.key}`;
            const on = tab === o.key;
            return (
              <span key={o.key}>
                <input type="radio" id={id} name={group} checked={on} onChange={() => setTab(o.key)} className="peer sr-only" />
                <label
                  htmlFor={id}
                  className={cn(
                    "relative flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-[length:var(--step-small)] font-semibold transition-colors",
                    "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent",
                    on ? "text-bg" : "text-muted hover:bg-surface hover:text-ink",
                  )}
                >
                  {on && (
                    <motion.span
                      layoutId={`${group}-pill`}
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      className="absolute inset-0 rounded-full bg-ink"
                    />
                  )}
                  <span className="relative">{o.label}</span>
                  <span className={cn("relative tabular-nums", on ? "text-bg/70" : "text-muted/70")}>{count(o.key)}</span>
                </label>
              </span>
            );
          })}
        </div>
        </MotionConfig>

        <div className="relative lg:w-64">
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

      {shown.length === 0 ? (
        <p className="mt-12 text-muted">{t.empty}</p>
      ) : (
        /* Keyed on the tab, so a new selection opens its covers again. */
        <ul key={tab} className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => {
            const category = categories.find((c) => c.key === p.category)!;
            return (
              <li key={p.slug}>
                <Link href={projectPath(lang, p.slug)} className="group block">
                  <Cover
                    project={p}
                    lang={lang}
                    sizes="(min-width:1024px) 31vw, (min-width:640px) 46vw, 92vw"
                    action={t.openProject}
                    style={{ "--d": `${(i % 3) * 90}ms` } as React.CSSProperties}
                  />

                  <span className="mt-5 block text-[length:var(--step-small)] font-semibold text-accent">
                    {category.name[lang]}
                    <span className="text-muted"> · {t.status[p.status]}</span>
                  </span>
                  <span className="mt-1.5 block">
                    <span className="display text-[length:var(--step-lead)] group-hover:text-accent"><span className="sweep">{p.name}</span></span>
                  </span>
                  <span className="mt-2 block text-[length:var(--step-body)] leading-[1.6] text-muted">{p.summary[lang]}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
