import { technologies } from "@/data/content";
import { ui } from "@/data/i18n";
import type { Lang } from "@/data/types";
import { AnswerSheet } from "./AnswerSheet";

export function ProjectIndex({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <section id="index" className="edge scroll-mt-20 py-16 sm:py-24">
      <div data-reveal className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
        <h2 className="display text-[length:var(--step-section)]">{t.indexTitle}</h2>
        <p className="text-[length:var(--step-small)] text-muted">{t.indexNote}</p>
      </div>

      <AnswerSheet lang={lang} />

      <div data-reveal className="mt-16 border-t border-surface-2 pt-8">
        <h3 className="text-[length:var(--step-small)] font-semibold text-muted">{t.builtWith}</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {technologies.map((x) => (
            <li key={x} className="rounded-full bg-surface px-4 py-2 text-[length:var(--step-small)] font-medium">{x}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
