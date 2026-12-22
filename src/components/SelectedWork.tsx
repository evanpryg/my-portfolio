import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";
import { projectPath, ui } from "@/data/i18n";
import { featuredProjects } from "@/data/projects";
import type { Lang } from "@/data/types";

/**
 * "Oversized visual, small cluster" — one project per block, three blocks,
 * the picture bleeding off the left edge. The span changes between blocks so
 * the rhythm moves while the structure holds; the ratio never changes, so
 * nothing is cropped out of its own frame.
 */
const SPAN = ["sm:col-span-7", "sm:col-span-6", "sm:col-span-8"];

export function SelectedWork({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const blocks = featuredProjects.filter((p) => p.images[0]).slice(0, 3);

  return (
    <section id="work" className="scroll-mt-6 pt-24 sm:pt-32">
      <h2 data-reveal className="edge chapter">{t.selected}</h2>

      <div className="mt-10 space-y-24 sm:mt-16 sm:space-y-40">
        {blocks.map((p, i) => {
          const category = categories.find((c) => c.key === p.category)!;
          return (
            <article key={p.slug} className="grid items-end gap-6 sm:grid-cols-12 sm:gap-x-6">
              <div data-reveal className={`relative -ml-[var(--edge)] aspect-[16/10] w-[calc(100%+var(--edge))] overflow-hidden sm:ml-0 sm:w-full ${SPAN[i]}`}>
                <Image
                  src={p.images[0]!}
                  alt={`${p.name} — ${p.summary[lang]}`}
                  fill
                  sizes="(min-width:640px) 58vw, 100vw"
                  priority={i === 0}
                  className="on-paper object-cover object-top"
                />
              </div>

              <div
                data-reveal
                style={{ "--d": "120ms" } as React.CSSProperties}
                className="edge sm:col-span-4 sm:col-start-9 sm:pl-0"
              >
                <h3 className="display chapter">
                  <Link href={projectPath(lang, p.slug)} className="hover:text-accent">{p.name}</Link>
                </h3>
                <p className="mt-3 text-[length:var(--step-small)] text-muted">
                  {category.name[lang]} · {t.status[p.status]}
                </p>
                <p className="mt-4 max-w-[34ch] text-[length:var(--step-body)] leading-[1.5] text-muted">
                  {p.summary[lang]}
                </p>
                <ul className="mt-4 text-[length:var(--step-small)] text-muted">
                  {p.technologies.slice(0, 4).map((x) => <li key={x} className="inline">{x}. </li>)}
                </ul>
                <Link
                  href={projectPath(lang, p.slug)}
                  className="mt-5 inline-block text-[length:var(--step-body)] text-accent underline underline-offset-4"
                >
                  {t.readMore}
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
