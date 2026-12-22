import * as icons from "simple-icons";
import { ui } from "@/data/i18n";
import { stack } from "@/data/stack";
import type { Lang } from "@/data/types";
import { Split } from "./Split";

interface SimpleIcon { path: string; hex: string; title: string }

function Mark({ name, icon }: { name: string; icon?: string }) {
  const si = icon ? (icons as unknown as Record<string, SimpleIcon>)[icon] : undefined;
  if (!si) {
    // No brand mark for this one: a monogram in the same frame.
    return (
      <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-md bg-surface-2 text-[11px] font-bold text-muted">
        {name.slice(0, 2).toUpperCase()}
      </span>
    );
  }
  return (
    <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-md bg-surface">
      <svg viewBox="0 0 24 24" width="16" height="16" fill={`#${si.hex}`} role="img">
        <path d={si.path} />
      </svg>
    </span>
  );
}

export function Stack({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <section id="stack" className="edge scroll-mt-20 py-16 sm:py-24">
      <h2 data-reveal="split" className="display max-w-[16ch] text-[length:var(--step-head)]"><Split text={t.stackTitle} /></h2>

      <div className="mt-12 border-t border-surface-2">
        {stack.map((g) => (
          <div key={g.name.en} data-reveal="rows" className="grid gap-5 border-b border-surface-2 py-8 sm:grid-cols-12 sm:gap-8">
            <div data-row style={{ "--i": 0 } as React.CSSProperties} className="sm:col-span-4">
              <h3 className="flex items-baseline gap-2.5">
                <span className="display text-[length:var(--step-lead)]">{g.name[lang]}</span>
                <span className="text-[length:var(--step-small)] text-accent">
                  {g.items.length} {t.stackItems}
                </span>
              </h3>
              <p className="mt-2 max-w-[34ch] text-[length:var(--step-small)] text-muted">{g.note[lang]}</p>
            </div>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-4 sm:col-span-8 lg:grid-cols-3">
              {g.items.map((it, i) => (
                <li key={it.name} data-row style={{ "--i": i + 1 } as React.CSSProperties} className="flex items-start gap-3">
                  <Mark name={it.name} icon={it.icon} />
                  <span>
                    <span className="block text-[length:var(--step-body)] leading-tight">{it.name}</span>
                    {(it.used || it.from) && (
                      <span className="mt-0.5 block text-[length:var(--step-small)] text-muted">
                        {it.used ? `${it.used} ${t.stackProjects}` : it.from}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
