"use client";

import Image from "next/image";
import { ArrowUpRight, FileText, Globe } from "lucide-react";
import type { Project } from "@/data/types";
import { GithubIcon } from "./icons";
import { ProjectFallback } from "./ProjectFallback";
import { StatusBadge } from "./StatusBadge";

interface Props {
  project: Project;
  onOpen: (p: Project) => void;
  priority?: boolean;
}

export function ProjectCard({ project: p, onOpen, priority }: Props) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/50 transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:bg-surface hover:shadow-[0_24px_60px_-28px_rgba(124,158,255,0.45)]">
      {/* Clickable surface — opens the detail view */}
      <button
        type="button"
        onClick={() => onOpen(p)}
        className="absolute inset-0 z-10 cursor-pointer"
        aria-label={`Open details for ${p.name}`}
      />

      {/* Thumbnail */}
      <div className="relative aspect-[16/10] overflow-hidden bg-base">
        {p.thumbnail ? (
          <Image
            src={p.thumbnail}
            alt={`Screenshot of ${p.name}`}
            fill
            sizes="(min-width:1280px) 30vw, (min-width:768px) 45vw, 92vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
            priority={priority}
          />
        ) : (
          <ProjectFallback project={p} />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-surface/15 to-transparent opacity-80" />
        <div className="absolute left-3.5 top-3.5">
          <StatusBadge status={p.status} />
        </div>
        {p.featured && (
          <div className="absolute right-3.5 top-3.5 rounded-full border border-accent/30 bg-base/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-accent backdrop-blur">
            Featured
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="eyebrow">{p.category}</p>
        <h3 className="mt-2.5 text-pretty text-lg font-semibold leading-snug tracking-[-0.01em] transition-colors group-hover:text-accent">
          {p.name}
        </h3>
        <p className="mt-2.5 line-clamp-3 flex-1 text-[13.5px] leading-relaxed text-secondary">
          {p.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {p.technologies.slice(0, 4).map((t) => (
            <li
              key={t}
              className="rounded-md border border-line bg-base px-2 py-1 text-[10.5px] font-medium text-secondary"
            >
              {t}
            </li>
          ))}
          {p.technologies.length > 4 && (
            <li className="rounded-md border border-line bg-base px-2 py-1 text-[10.5px] font-medium text-secondary/70">
              +{p.technologies.length - 4}
            </li>
          )}
        </ul>

        {/* Actions sit above the overlay button so they stay clickable. */}
        <div className="relative z-20 mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
          {p.liveUrl && (
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-[11.5px] font-semibold text-base transition-opacity hover:opacity-90"
            >
              <Globe size={12} />
              Live Demo
              <ArrowUpRight size={11} />
            </a>
          )}
          {p.githubUrl && (
            <a
              href={p.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-[11.5px] font-semibold text-secondary transition-colors hover:border-accent/50 hover:text-primary"
            >
              <GithubIcon size={12} />
              GitHub
              <ArrowUpRight size={11} />
            </a>
          )}
          {p.caseStudy && (
            <button
              type="button"
              onClick={() => onOpen(p)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-accent/30 bg-accent/10 px-3 py-1.5 text-[11.5px] font-semibold text-accent transition-colors hover:bg-accent/20"
            >
              <FileText size={12} />
              Case Study
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
