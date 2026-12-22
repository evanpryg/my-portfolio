"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AlertCircle,
  ArrowUpRight,
  Globe,
  Lightbulb,
  Target,
  Trophy,
  User,
  X,
} from "lucide-react";
import type { Project } from "@/data/types";
import { GithubIcon } from "./icons";
import { ProjectFallback } from "./ProjectFallback";
import { StatusBadge } from "./StatusBadge";

interface Props {
  project: Project | null;
  onClose: () => void;
}

function Block({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-line pt-7">
      <h4 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
        <Icon size={13} />
        {title}
      </h4>
      <div className="mt-4 text-[14.5px] leading-relaxed text-secondary">{children}</div>
    </section>
  );
}

export function ProjectModal({ project, onClose }: Props) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.dataset.locked = project ? "true" : "false";
    return () => {
      document.body.dataset.locked = "false";
    };
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    panelRef.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  const cs = project?.caseStudy ?? null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto overscroll-contain bg-base/80 p-0 backdrop-blur-md sm:p-6 lg:p-10"
          initial={reduce ? undefined : { opacity: 0 }}
          animate={reduce ? undefined : { opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} details`}
        >
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            initial={reduce ? undefined : { opacity: 0, y: 28, scale: 0.985 }}
            animate={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 16, scale: 0.99 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-4xl rounded-none border-line bg-surface shadow-2xl outline-none sm:rounded-2xl sm:border"
          >
            {/* Header image */}
            <div className="relative aspect-[16/9] overflow-hidden rounded-none bg-base sm:rounded-t-2xl">
              {project.thumbnail ? (
                <Image
                  src={project.thumbnail}
                  alt={`Screenshot of ${project.name}`}
                  fill
                  sizes="(min-width:1024px) 56rem, 100vw"
                  className="object-cover object-top"
                />
              ) : (
                <ProjectFallback project={project} size="wide" />
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-surface/35 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-line bg-base/85 text-primary backdrop-blur transition-colors hover:border-accent/60"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-6 sm:p-9 lg:p-11">
              <div className="flex flex-wrap items-center gap-2.5">
                <StatusBadge status={project.status} />
                <span className="rounded-full border border-line bg-base px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-secondary">
                  {project.category}
                </span>
                {project.year && (
                  <span className="text-[11px] tracking-wide text-secondary/70">
                    {project.year}
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-balance text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
                {project.name}
              </h3>
              <p className="mt-4 text-pretty text-[15px] leading-relaxed text-secondary">
                {project.longDescription}
              </p>

              {project.note && (
                <p className="mt-5 flex gap-2.5 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] p-4 text-[13px] leading-relaxed text-amber-200/90">
                  <AlertCircle size={15} className="mt-0.5 shrink-0" />
                  <span>{project.note}</span>
                </p>
              )}

              {/* Links */}
              <div className="mt-7 flex flex-wrap gap-2.5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[13px] font-semibold text-base transition-opacity hover:opacity-90"
                  >
                    <Globe size={14} />
                    Visit Live Site
                    <ArrowUpRight size={13} />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-[13px] font-semibold text-primary transition-colors hover:border-accent/60"
                  >
                    <GithubIcon size={14} />
                    View Source
                    <ArrowUpRight size={13} />
                  </a>
                )}
              </div>

              {/* Gallery */}
              {project.gallery.length > 1 && (
                <div className="mt-8">
                  <h4 className="eyebrow">Gallery</h4>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-3">
                    {project.gallery.slice(1).map((g) => (
                      <li
                        key={g}
                        className="relative aspect-[16/11] overflow-hidden rounded-lg border border-line bg-base"
                      >
                        <Image
                          src={g}
                          alt={`${project.name} screenshot`}
                          fill
                          sizes="(min-width:640px) 16rem, 90vw"
                          className="object-cover object-top"
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tech */}
              <div className="mt-8">
                <h4 className="eyebrow">Technologies</h4>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.technologies.map((t) => (
                    <li
                      key={t}
                      className="rounded-md border border-line bg-base px-2.5 py-1 text-[11.5px] font-medium text-secondary"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 space-y-7">
                <Block icon={AlertCircle} title="The problem">
                  <p>{project.problem}</p>
                </Block>
                <Block icon={User} title="My contribution">
                  <p>{project.contribution}</p>
                </Block>

                {cs && (
                  <>
                    <Block icon={Target} title="Objectives">
                      <ul className="space-y-2">
                        {cs.objectives.map((o) => (
                          <li key={o} className="flex gap-2.5">
                            <span className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-accent" />
                            <span>{o}</span>
                          </li>
                        ))}
                      </ul>
                    </Block>

                    <Block icon={User} title="Role">
                      <p>{cs.role}</p>
                    </Block>

                    <Block icon={Target} title="Process">
                      <ol className="space-y-5">
                        {cs.process.map((step, i) => (
                          <li key={step.title} className="flex gap-4">
                            <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-line bg-base text-[11px] font-bold text-accent">
                              {i + 1}
                            </span>
                            <div>
                              <p className="text-[14px] font-semibold text-primary">
                                {step.title}
                              </p>
                              <p className="mt-1.5">{step.detail}</p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </Block>

                    <Block icon={Target} title="Key features">
                      <ul className="grid gap-2 sm:grid-cols-2">
                        {cs.keyFeatures.map((f) => (
                          <li
                            key={f}
                            className="rounded-lg border border-line bg-base px-3.5 py-2.5 text-[13px]"
                          >
                            {f}
                          </li>
                        ))}
                      </ul>
                    </Block>

                    <Block icon={Trophy} title="Outcomes">
                      <ul className="space-y-2">
                        {cs.outcomes.map((o) => (
                          <li key={o} className="flex gap-2.5">
                            <span className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-emerald-400" />
                            <span>{o}</span>
                          </li>
                        ))}
                      </ul>
                    </Block>

                    <Block icon={Lightbulb} title="Lessons learned">
                      <ul className="space-y-2.5">
                        {cs.lessons.map((l) => (
                          <li key={l} className="flex gap-2.5">
                            <span className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-accent" />
                            <span>{l}</span>
                          </li>
                        ))}
                      </ul>
                    </Block>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
