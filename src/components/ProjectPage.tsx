import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";
import { categories } from "@/data/categories";
import { projectPath, ui } from "@/data/i18n";
import { projects } from "@/data/projects";
import type { Lang, Project } from "@/data/types";
import { Cover } from "./Cover";
import { Footer } from "./Footer";
import { Nav } from "./Nav";
import { Split } from "./Split";

export function ProjectPage({ project: p, lang }: { project: Project; lang: Lang }) {
  const t = ui[lang];
  const category = categories.find((c) => c.key === p.category)!;
  const here = projects.findIndex((x) => x.slug === p.slug);
  /** Four neighbours from the same category first, then the rest in order. */
  const others = [...projects.slice(here + 1), ...projects.slice(0, here)];
  const more = [...others.filter((x) => x.category === p.category), ...others.filter((x) => x.category !== p.category)].slice(0, 4);
  const { shots } = p.cover;
  const upright = shots.every((s) => s.h > s.w);
  const next = projects[(here + 1) % projects.length]!;

  return (
    <>
      <Nav lang={lang} otherHref={lang === "id" ? `/en/projects/${p.slug}` : `/projects/${p.slug}`} />
      <main id="main">
      <article className="edge pb-24 pt-10 sm:pt-14">

        <div className="mt-6 grid gap-10 sm:grid-cols-12 sm:gap-8">
          <div className="sm:col-span-7">
            <h1 data-reveal="split" className="display max-w-[16ch] text-[clamp(2.25rem,6vw,4.5rem)]"><Split text={p.name} /></h1>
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

        {!p.liveUrl && !p.githubUrl && p.status !== "Live" && (
          <p className="mt-10 inline-flex items-center gap-2 rounded-xl bg-surface px-4 py-3 text-[length:var(--step-body)] text-muted">
            <Terminal size={16} /> {t.notPublic}
          </p>
        )}

        <Cover project={p} lang={lang} sizes="92vw" priority className="mt-14 sm:!aspect-[16/9]" />

        {/* The same screens, flat and uncropped, for reading. */}
        <h2 data-reveal="split" className="display mt-20 text-[length:var(--step-section)]"><Split text={t.screens} /></h2>
        <div className={upright ? "mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" : "mt-8 grid gap-6 sm:grid-cols-12"}>
          {shots.map((s, k) => (
            <figure
              key={s.src}
              data-reveal="img"
              className={upright ? "" : s.h > s.w ? "sm:col-span-4" : shots.length > 1 && k > 0 ? "sm:col-span-8" : "sm:col-span-12"}
            >
              <div className="frame overflow-hidden rounded-xl border border-surface-2">
                <Image src={s.src} alt={`${p.name}: ${p.summary[lang]}`} width={s.w} height={s.h} sizes={upright ? "(min-width:1024px) 30vw, (min-width:640px) 46vw, 92vw" : "92vw"} className="block h-auto w-full" />
              </div>
            </figure>
          ))}
        </div>

        {/* More work, so the page ends on pictures rather than on a link. */}
        <h2 data-reveal="split" className="display mt-24 text-[length:var(--step-section)]"><Split text={t.selected} /></h2>
        <ul className="mt-8 grid gap-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {more.map((m, i) => (
            <li key={m.slug}>
              <Link href={projectPath(lang, m.slug)} className="group block">
                <Cover project={m} lang={lang} sizes="(min-width:1024px) 23vw, (min-width:640px) 46vw, 92vw" action={t.openProject} style={{ "--d": `${i * 90}ms` } as React.CSSProperties} />
                <span className="mt-3 block text-[length:var(--step-lead)] group-hover:text-accent"><span className="sweep">{m.name}</span></span>
                <span className="mt-1 block text-[length:var(--step-body)] text-muted">{m.summary[lang]}</span>
              </Link>
            </li>
          ))}
        </ul>

        <Link href={projectPath(lang, next.slug)} data-reveal className="mt-8 block">
          <span className="display block text-[length:var(--step-section)] hover:text-accent"><span className="sweep">{next.name}</span></span>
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
