"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { caseStudyProjects } from "@/data/projects";
import type { Project } from "@/data/types";
import { ProjectFallback } from "./ProjectFallback";
import { ProjectModal } from "./ProjectModal";
import { Reveal } from "./Reveal";
import { StatusBadge } from "./StatusBadge";

export function CaseStudies() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <>
      <ul className="space-y-5">
        {caseStudyProjects.map((p, i) => (
          <Reveal as="li" key={p.id} delay={Math.min(i, 4) * 0.06}>
            <button
              type="button"
              onClick={() => setOpen(p)}
              className="group grid w-full gap-0 overflow-hidden rounded-2xl border border-line bg-surface/40 text-left transition-all duration-500 hover:border-accent/40 hover:bg-surface md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-base md:aspect-auto md:min-h-[15rem]">
                {p.thumbnail ? (
                  <Image
                    src={p.thumbnail}
                    alt={`Screenshot of ${p.name}`}
                    fill
                    sizes="(min-width:768px) 42vw, 92vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                ) : (
                  <ProjectFallback project={p} size="wide" />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent to-surface/40 md:to-surface/70" />
              </div>

              <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                <div className="flex flex-wrap items-center gap-2.5">
                  <StatusBadge status={p.status} />
                  <span className="eyebrow">{p.category}</span>
                </div>
                <h3 className="mt-4 text-balance text-xl font-semibold leading-snug tracking-[-0.015em] transition-colors group-hover:text-accent sm:text-2xl">
                  {p.name}
                </h3>
                <p className="mt-3 text-pretty text-[14px] leading-relaxed text-secondary">
                  {p.caseStudy!.problem.split(". ").slice(0, 2).join(". ")}.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-[12.5px] font-semibold text-accent">
                  Read the case study
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </div>
            </button>
          </Reveal>
        ))}
      </ul>
      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </>
  );
}
