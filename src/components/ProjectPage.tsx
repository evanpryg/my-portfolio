import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Globe, Info } from "lucide-react";
import { categories } from "@/data/categories";
import { ui } from "@/data/i18n";
import type { Lang, Project } from "@/data/types";
import { GithubIcon } from "./icons";
import { ProjectCover } from "./ProjectCover";
import { StatusBadge } from "./StatusBadge";

export function ProjectPage({ project: p, lang }: { project: Project; lang: Lang }) {
  const t = ui[lang];
  const category = categories.find((c) => c.key === p.category)!;
  const button = "inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold";

  return (
    <article className="shell max-w-4xl pb-20 pt-24 sm:pt-28">
      <Link href={`${t.home}#work`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-secondary hover:text-primary">
        <ArrowLeft size={16} /> {t.back}
      </Link>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <StatusBadge status={p.status} lang={lang} />
        <span className="eyebrow">{category.name[lang]}</span>
      </div>
      <h1 className="mt-4 text-3xl font-bold tracking-[-0.02em] sm:text-5xl">{p.name}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-secondary">{p.summary[lang]}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        {p.liveUrl && (
          <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className={`${button} bg-primary text-base`}>
            <Globe size={16} /> {t.visit} <ArrowUpRight size={14} />
          </a>
        )}
        {p.githubUrl && (
          <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className={`${button} border border-line text-primary hover:border-accent/60`}>
            <GithubIcon size={16} /> {t.source} <ArrowUpRight size={14} />
          </a>
        )}
      </div>

      {p.note && (
        <p className="mt-6 flex gap-3 rounded-xl border border-line bg-surface/60 p-4 text-sm leading-relaxed text-secondary">
          <Info size={16} className="mt-0.5 shrink-0 text-accent" />
          {p.note[lang]}
        </p>
      )}

      <div className="group relative mt-8 aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface/40">
        <ProjectCover project={p} lang={lang} priority sizes="(min-width:1024px) 56rem, 92vw" />
      </div>
      {p.images.length > 1 && (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {p.images.slice(1).map((src) => (
            <li key={src} className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line">
              <Image src={src} alt={p.name} fill sizes="(min-width:640px) 28rem, 92vw" className="object-cover object-top" />
            </li>
          ))}
        </ul>
      )}

      {p.technologies.length > 0 && (
        <>
          <h2 className="eyebrow mt-10">{t.tech}</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {p.technologies.map((x) => (
              <li key={x} className="rounded-md border border-line bg-surface/50 px-3 py-1.5 text-sm text-secondary">{x}</li>
            ))}
          </ul>
        </>
      )}
    </article>
  );
}
