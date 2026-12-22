import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Lock, Terminal } from "lucide-react";
import { categories } from "@/data/categories";
import { projectPath, ui } from "@/data/i18n";
import { projects } from "@/data/projects";
import type { Lang, Project } from "@/data/types";
import { Footer } from "./Footer";
import { Nav } from "./Nav";

export function ProjectPage({ project: p, lang }: { project: Project; lang: Lang }) {
  const t = ui[lang];
  const category = categories.find((c) => c.key === p.category)!;
  const here = projects.findIndex((x) => x.slug === p.slug);
  /** Other projects that have a picture, so the page ends on real work. */
  const more = projects
    .filter((x) => x.slug !== p.slug && x.images[0])
    .slice(0, 4);
  const next = projects[(here + 1) % projects.length]!;

  return (
    <>
      <Nav lang={lang} otherHref={lang === "id" ? `/en/projects/${p.slug}` : `/projects/${p.slug}`} />
      <main id="main">
      <article className="edge pb-24 pt-10 sm:pt-14">

        <div className="mt-6 grid gap-10 sm:grid-cols-12 sm:gap-8">
          <div className="sm:col-span-7">
            <h1 data-reveal className="display max-w-[16ch] text-[clamp(2.25rem,6vw,4.5rem)]">{p.name}</h1>
            <p data-reveal className="mt-4 text-[length:var(--step-small)] text-muted">
              {category.name[lang]} · {t.status[p.status]}
            </p>
            <p data-reveal className="mt-6 max-w-[46ch] text-[length:var(--step-lead)] leading-[1.35]">{p.summary[lang]}</p>

            {/* The primary action is a real button on the first screen. */}
            <div data-reveal className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={p.liveUrl ?? p.githubUrl ?? `${t.home}#contact`}
                {...(p.liveUrl || p.githubUrl ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 text-[length:var(--step-small)] font-semibold text-bg transition-colors hover:bg-accent"
              >
                {p.liveUrl ? t.visit : p.githubUrl ? t.source : t.askAbout}
              </a>
              {p.liveUrl && p.githubUrl && (
                <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center text-[length:var(--step-small)] font-semibold underline underline-offset-4 hover:text-accent">
                  {t.source}
                </a>
              )}
            </div>
          </div>

          {/* The right half carries the technologies, set large. */}
          {p.technologies.length > 0 && (
            <p data-reveal className="self-end text-[length:var(--step-lead)] leading-[1.4] sm:col-span-4 sm:col-start-9">
              <span className="text-muted">{t.tech}: </span>
              {p.technologies.join(", ")}.
            </p>
          )}
        </div>

        {p.note && (
          <p className="mt-10 max-w-[62ch] rounded-xl bg-surface p-5 text-[length:var(--step-body)] leading-[1.6]">{p.note[lang]}</p>
        )}

        {p.images.length > 0 ? (
          <div className="mt-14 space-y-10">
            {p.images.map((src, k) => (
              <div
                key={src}
                data-reveal
                className={`relative overflow-hidden ${k === 0 ? "aspect-[16/10] rounded-xl" : "aspect-[16/10] rounded-xl sm:w-[72%]"}`}
              >
                <Image src={src} alt={`${p.name} — ${p.summary[lang]}`} fill sizes={k === 0 ? "100vw" : "(min-width:640px) 70vw, 100vw"} priority={k === 0} className="object-cover object-top" />
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-14 inline-flex items-center gap-2 bg-surface px-4 py-3 text-[length:var(--step-body)] text-muted">
            {p.liveUrl ? <Lock size={16} /> : <Terminal size={16} />}
            {p.liveUrl ? t.locked : t.notPublic}
          </p>
        )}

        {/* More work, so the page ends on pictures rather than on a link. */}
        <h2 data-reveal className="display mt-24 text-[length:var(--step-section)]">{t.selected}</h2>
        <ul data-reveal className="mt-8 grid gap-8 sm:grid-cols-4 sm:gap-6">
          {more.map((m, i) => (
            <li key={m.slug} data-reveal style={{ "--d": `${i * 100}ms` } as React.CSSProperties}>
              <Link href={projectPath(lang, m.slug)} className="group block">
                <span className="relative block aspect-[16/10] overflow-hidden rounded-xl bg-surface">
                  <Image src={m.images[0]!} alt={m.name} fill sizes="(min-width:640px) 23vw, 92vw" className="object-cover object-top" />
                </span>
                <span className="mt-3 block text-[length:var(--step-lead)] group-hover:text-accent">{m.name}</span>
                <span className="mt-1 block text-[length:var(--step-body)] text-muted">{m.summary[lang]}</span>
              </Link>
            </li>
          ))}
        </ul>

        <Link href={projectPath(lang, next.slug)} data-reveal className="mt-8 block">
          <span className="display block text-[length:var(--step-section)] hover:text-accent">{next.name}</span>
          <span className="mt-1 block text-[length:var(--step-body)] text-muted">{t.nextProject}</span>
        </Link>
        <Link href={`${t.home}#projects`} className="mt-16 inline-flex min-h-11 items-center gap-2 text-[length:var(--step-small)] font-semibold hover:text-accent">
          <ArrowLeft size={16} /> {t.back}
        </Link>
      </article>
      </main>
      <Footer lang={lang} />
    </>
  );
}
