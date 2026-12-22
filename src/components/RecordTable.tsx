import { ui } from "@/data/i18n";
import { records } from "@/data/journey";
import type { Lang } from "@/data/types";
import { Split } from "./Split";

export function RecordTable({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <section id="record" className="edge scroll-mt-20 pb-4">
      <h2 data-reveal="split" className="display text-[length:var(--step-section)]">
        <Split text={`${t.recordTitle} ${t.recordTitle2}`} />
      </h2>

      <table data-reveal="rows" className="mt-6 w-full border-collapse text-left">
        <caption className="sr-only">{t.recordTitle} {t.recordTitle2}</caption>
        <tbody>
          {records.map((r, i) => (
            <tr key={r.title.en} data-row style={{ "--i": i } as React.CSSProperties} className="border-b border-surface-2">
              <th scope="row" className="w-[14%] py-3 pr-4 align-top text-[length:var(--step-small)] font-medium tabular-nums text-muted">
                {r.year}
              </th>
              <td className="py-3 pr-4 align-top text-[length:var(--step-body)] font-semibold">
                {r.title[lang]}
                {r.proofUrl && (
                  <>
                    {" "}
                    <a href={r.proofUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-accent underline underline-offset-4">
                      {t.proof}
                    </a>
                  </>
                )}
              </td>
              <td className="hidden py-3 pr-4 align-top text-[length:var(--step-body)] text-muted sm:table-cell">{r.detail[lang]}</td>
              <td className="py-3 align-top text-right text-[length:var(--step-small)] text-muted">{t.kinds[r.kind]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
