"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { activeCategories, categoryCounts, projects } from "@/data/projects";
import type { Project, ProjectCategory } from "@/data/types";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { Reveal } from "./Reveal";

type Filter = ProjectCategory | "All";

export function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [open, setOpen] = useState<Project | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (filter !== "All" && p.category !== filter) return false;
      if (featuredOnly && !p.featured) return false;
      if (!q) return true;
      const haystack = [
        p.name,
        p.description,
        p.longDescription,
        p.category,
        p.status,
        ...p.technologies,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [filter, query, featuredOnly]);

  const filters: { key: Filter; label: string; count: number }[] = [
    { key: "All", label: "All", count: projects.length },
    ...activeCategories.map((c) => ({
      key: c as Filter,
      label: c,
      count: categoryCounts[c] ?? 0,
    })),
  ];

  const reset = () => {
    setFilter("All");
    setQuery("");
    setFeaturedOnly(false);
  };

  return (
    <>
      {/* Controls */}
      <Reveal>
        <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                aria-pressed={filter === f.key}
                className={cn(
                  "shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[12.5px] font-medium transition-all",
                  filter === f.key
                    ? "border-accent/50 bg-accent/12 text-primary"
                    : "border-line bg-surface/50 text-secondary hover:border-line hover:bg-surface hover:text-primary",
                )}
              >
                {f.label}
                <span
                  className={cn(
                    "ml-2 text-[10.5px] tabular-nums",
                    filter === f.key ? "text-accent" : "text-secondary/60",
                  )}
                >
                  {f.count}
                </span>
              </button>
            ))}
          </div>

          <div className="flex w-full shrink-0 items-center gap-2.5 xl:w-auto">
            <button
              type="button"
              onClick={() => setFeaturedOnly((v) => !v)}
              aria-pressed={featuredOnly}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[12.5px] font-medium transition-colors",
                featuredOnly
                  ? "border-accent/50 bg-accent/12 text-primary"
                  : "border-line bg-surface/50 text-secondary hover:text-primary",
              )}
            >
              <SlidersHorizontal size={13} />
              Featured
            </button>

            <div className="relative w-full xl:w-64">
              <Search
                size={15}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects or tech…"
                aria-label="Search projects"
                className="w-full rounded-full border border-line bg-surface/50 py-2.5 pl-10 pr-9 text-[13px] text-primary placeholder:text-secondary/70 focus:border-accent/50 focus:outline-none focus:ring-0"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-primary"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </div>

        <p className="mt-5 text-[12.5px] text-secondary" aria-live="polite">
          Showing <span className="font-semibold text-primary">{results.length}</span> of{" "}
          {projects.length} projects
          {filter !== "All" && <> in {filter}</>}
          {featuredOnly && <> · featured only</>}
          {query && (
            <>
              {" "}
              matching <span className="text-primary">&ldquo;{query}&rdquo;</span>
            </>
          )}
        </p>
      </Reveal>

      {/* Grid */}
      {results.length > 0 ? (
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((p, i) => (
            <Reveal as="li" key={p.id} delay={Math.min(i, 5) * 0.05} className="h-full">
              <ProjectCard project={p} onOpen={setOpen} priority={i < 3} />
            </Reveal>
          ))}
        </ul>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-line bg-surface/30 py-20 text-center">
          <p className="text-[15px] font-medium text-primary">No projects match that.</p>
          <p className="mt-2 text-[13px] text-secondary">
            Try a different category or search term.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 rounded-full border border-line px-4 py-2 text-[12.5px] font-medium text-secondary transition-colors hover:border-accent/50 hover:text-primary"
          >
            Reset filters
          </button>
        </div>
      )}

      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </>
  );
}
