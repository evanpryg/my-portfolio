"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Lock, Search, Terminal } from "lucide-react";
import { categories } from "@/data/categories";
import { projectPath, ui } from "@/data/i18n";
import { featuredProjects, projects } from "@/data/projects";
import { profile } from "@/data/profile";
import type { CategoryKey, Lang } from "@/data/types";
import { cn } from "@/lib/utils";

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
        <h2 className="display text-[length:var(--step-head)] sm:col-span-7">{t.projectsTitle}</h2>
        <div className="sm:col-span-4 sm:col-start-9 sm:pt-3">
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
                    "flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-[length:var(--step-small)] font-semibold transition-colors",
                    "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent",
                    on ? "bg-ink text-bg" : "text-muted hover:bg-surface hover:text-ink",
                  )}
                >
                  {o.label}
                  <span className={cn("tabular-nums", on ? "text-bg/70" : "text-muted/70")}>{count(o.key)}</span>
                </label>
              </span>
            );
          })}
        </div>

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
        <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => {
            const category = categories.find((c) => c.key === p.category)!;
            return (
              <li key={p.slug}>
                <Link href={projectPath(lang, p.slug)} className="group block">
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
                    {p.images[0] ? (
                      <Image
                        src={p.images[0]}
                        alt={`${p.name} — ${p.summary[lang]}`}
                        fill
                        sizes="(min-width:1024px) 31vw, (min-width:640px) 46vw, 92vw"
                        priority={i < 3}
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <span
                        className="absolute inset-0 flex flex-col justify-between p-6 transition-transform duration-700 group-hover:scale-[1.02]"
                        style={{ backgroundColor: category.tint }}
                      >
                        <span className="flex items-center gap-2 text-[length:var(--step-small)] font-semibold text-accent">
                          {p.liveUrl ? <Lock size={13} /> : <Terminal size={13} />}
                          {p.liveUrl ? t.locked : t.notPublic}
                        </span>
                        <span>
                          <span className="display block text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.05] text-ink">
                            {p.name}
                          </span>
                          {p.technologies.length > 0 && (
                            <span className="mt-2 block text-[length:var(--step-small)] text-muted">
                              {p.technologies.slice(0, 3).join(" · ")}
                            </span>
                          )}
                        </span>
                      </span>
                    )}
                  </span>

                  <span className="mt-5 block text-[length:var(--step-small)] font-semibold text-accent">
                    {category.name[lang]}
                    <span className="text-muted"> · {t.status[p.status]}</span>
                  </span>
                  <span className="mt-1.5 flex items-start justify-between gap-3">
                    <span className="display text-[length:var(--step-lead)] group-hover:text-accent">{p.name}</span>
                    <ArrowUpRight size={19} className="mt-1 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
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
