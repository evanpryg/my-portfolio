import { Award, ArrowUpRight } from "lucide-react";
import { about, experiments } from "@/data/content";
import { ui } from "@/data/i18n";
import { achievements, journey } from "@/data/journey";
import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import type { Lang } from "@/data/types";
import { AnimatedText } from "./AnimatedText";
import { Reveal } from "./Reveal";

export function Achievements({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <section aria-label={t.achievements} className="shell pb-6">
      <h2 className="eyebrow">{t.achievements}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((a, i) => (
          <Reveal as="li" key={a.title.en} delay={i * 0.06}>
            <div className="flex h-full gap-3 rounded-xl border border-line bg-surface/50 p-4">
              <Award size={18} className="mt-0.5 shrink-0 text-amber-300" />
              <div>
                <p className="text-sm font-semibold leading-snug">{a.title[lang]}</p>
                <p className="mt-1 text-xs text-secondary">{a.year}</p>
                {a.proofUrl && (
                  <a href={a.proofUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-accent">
                    {t.proof} <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

export function About({ lang }: { lang: Lang }) {
  const a = about[lang];
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-20">
      <div>
        <AnimatedText as="p" text={a.lead} stagger={0.025} className="block text-xl font-medium leading-snug sm:text-2xl" />
        {a.paragraphs.map((p) => (
          <Reveal key={p}>
            <p className="mt-5 text-[1rem] leading-relaxed text-secondary">{p}</p>
          </Reveal>
        ))}
      </div>
      <dl className="h-fit space-y-4 rounded-xl border border-line bg-surface/40 p-6 text-sm">
        <div>
          <dt className="eyebrow">{lang === "id" ? "Pendidikan" : "Education"}</dt>
          <dd className="mt-1">{profile.education[lang]}</dd>
        </div>
        <div>
          <dt className="eyebrow">{lang === "id" ? "Domisili" : "Based in"}</dt>
          <dd className="mt-1">{profile.location}</dd>
        </div>
      </dl>
    </div>
  );
}

export function Journey({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
      <ol className="border-l border-line">
        {journey.map((e) => (
          <Reveal as="li" key={e.title.en} className="relative pb-7 pl-6 last:pb-0">
            <span aria-hidden className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-accent" />
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">{e.period[lang]}</p>
            <h3 className="mt-1 text-[1rem] font-semibold">{e.title[lang]}</h3>
            <p className="mt-1 text-sm text-secondary">{e.detail[lang]}</p>
          </Reveal>
        ))}
      </ol>

      <div>
        <h3 className="eyebrow">{t.skills}</h3>
        <div className="mt-4 space-y-5">
          {skillGroups.map((g) => (
            <div key={g.name.en}>
              <p className="text-sm font-semibold">{g.name[lang]}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <li key={i} className="rounded-md border border-line bg-surface/50 px-2.5 py-1 text-xs text-secondary">{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h3 className="eyebrow mt-10">{t.experiments}</h3>
        <ul className="mt-4 space-y-4">
          {experiments.map((e) => (
            <li key={e.title.en}>
              <p className="text-sm font-semibold">{e.title[lang]}</p>
              <p className="mt-1 text-sm text-secondary">{e.detail[lang]}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
