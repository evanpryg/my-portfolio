import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/data/categories";
import { projectPath, ui } from "@/data/i18n";
import { featuredProjects } from "@/data/projects";
import type { Lang } from "@/data/types";

export function SelectedWork({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const blocks = featuredProjects.filter((p) => p.images[0]).slice(0, 4);

  return (
    <section id="work" className="edge scroll-mt-20 py-16 sm:py-24">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="display text-[length:var(--step-section)]">{t.selected}</h2>
        <a href="#index" className="text-[length:var(--step-small)] font-semibold underline underline-offset-4 hover:text-accent">
          {t.howSkip}
        </a>
      </div>

      <ul className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2">
        {blocks.map((p, i) => {
          const category = categories.find((c) => c.key === p.category)!;
          return (
            <li key={p.slug} data-reveal style={{ "--d": `${(i % 2) * 90}ms` } as React.CSSProperties}>
              <Link href={projectPath(lang, p.slug)} className="group block">
                <span className="relative block aspect-[16/10] overflow-hidden rounded-xl bg-surface">
                  <Image
                    src={p.images[0]!}
                    alt={`${p.name} — ${p.summary[lang]}`}
                    fill
                    sizes="(min-width:640px) 46vw, 92vw"
                    priority={i < 2}
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </span>
                <span className="mt-5 flex items-start justify-between gap-4">
                  <span className="display text-[length:var(--step-lead)] group-hover:text-accent">{p.name}</span>
                  <ArrowUpRight size={20} className="mt-1 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </span>
                <span className="mt-2 block text-[length:var(--step-body)] leading-[1.6] text-muted">{p.summary[lang]}</span>
                <span className="mt-3 block text-[length:var(--step-small)] text-muted">
                  {category.name[lang]} · {t.status[p.status]}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
