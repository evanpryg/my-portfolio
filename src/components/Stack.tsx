import * as icons from "simple-icons";
import { ui } from "@/data/i18n";
import { stack } from "@/data/stack";
import type { Lang } from "@/data/types";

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
      <h2 className="display max-w-[16ch] text-[length:var(--step-head)]">{t.stackTitle}</h2>

      <div className="mt-12 border-t border-surface-2">
        {stack.map((g) => (
          <div key={g.name.en} data-reveal className="grid gap-5 border-b border-surface-2 py-8 sm:grid-cols-12 sm:gap-8">
            <h3 className="flex items-baseline gap-2.5 sm:col-span-4">
              <span className="display text-[length:var(--step-lead)]">{g.name[lang]}</span>
              <span className="text-[length:var(--step-small)] text-accent">
                {g.items.length} {t.stackItems}
              </span>
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-4 sm:col-span-8 lg:grid-cols-3">
              {g.items.map((it) => (
                <li key={it.name} className="flex items-center gap-3">
                  <Mark name={it.name} icon={it.icon} />
                  <span className="text-[length:var(--step-body)]">{it.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
