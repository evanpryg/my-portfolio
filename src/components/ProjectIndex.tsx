import { technologies } from "@/data/content";
import { ui } from "@/data/i18n";
import type { Lang } from "@/data/types";
import { AnswerSheet } from "./AnswerSheet";

export function ProjectIndex({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <section
      id="index"
      className="edge scroll-mt-6 pt-28 sm:pt-40"
      style={
        {
          // One size for every cell in the line-up.
          "--row": "var(--step-lead)",
          "--rowsub": "var(--step-body)",
        } as React.CSSProperties
      }
    >
      <div data-reveal className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
        <h2 className="chapter">{t.indexTitle}</h2>
        <p className="text-[length:var(--step-small)] text-muted">{t.indexNote}</p>
      </div>

      <AnswerSheet lang={lang} />

      <p data-reveal className="mt-20 max-w-[62ch] text-[clamp(1.25rem,2.4vw,2rem)] leading-[1.3]">
        <span className="text-muted">{t.builtWith} </span>
        {technologies.join(", ")}.
      </p>
    </section>
  );
}
