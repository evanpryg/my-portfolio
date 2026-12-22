import { ui } from "@/data/i18n";
import { records } from "@/data/journey";
import type { Lang } from "@/data/types";

/** "Recognition as a table" — four columns, no rules, alternating tone. */
export function RecordTable({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <section id="record" className="edge scroll-mt-6 pt-28 sm:pt-40">
      <h2 data-reveal className="display text-[clamp(2.25rem,5vw,4.5rem)]">
        {t.recordTitle}
        <span className="block pl-[16.666%]">{t.recordTitle2}</span>
      </h2>

      <table data-reveal className="mt-12 w-full border-collapse text-left sm:mt-16">
        <caption className="sr-only">{t.recordTitle} {t.recordTitle2}</caption>
        <tbody>
          {records.map((r, i) => (
            <tr key={r.title.en} className={i % 2 === 1 ? "bg-surface" : undefined}>
              <th scope="row" className="w-[12%] py-3.5 pl-3 align-top text-[length:var(--step-body)] font-normal tabular-nums text-muted">
                {r.year}
              </th>
              <td className="py-3.5 pr-4 align-top text-[length:var(--step-body)]">
                {r.title[lang]}
                {r.proofUrl && (
                  <>
                    {" "}
                    <a href={r.proofUrl} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
                      {t.proof}
                    </a>
                  </>
                )}
              </td>
              <td className="hidden py-3.5 pr-4 align-top text-[length:var(--step-body)] text-muted sm:table-cell">
                {r.detail[lang]}
              </td>
              <td className="py-3.5 pr-3 align-top text-right text-[length:var(--step-body)] text-muted">
                {t.kinds[r.kind]}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
