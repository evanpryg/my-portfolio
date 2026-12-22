import { beyondTheCode } from "@/data/content";
import { Reveal } from "./Reveal";

export function Beyond() {
  return (
    <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {beyondTheCode.map((b, i) => (
        <Reveal key={b.title} delay={Math.min(i, 5) * 0.04} className="h-full">
          <div className="group h-full bg-base p-7 transition-colors hover:bg-surface/60 sm:p-8">
            <span className="text-[11px] font-semibold tabular-nums text-accent/70">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-[17px] font-semibold tracking-[-0.01em]">{b.title}</h3>
            <p className="mt-3 text-pretty text-[14px] leading-relaxed text-secondary">
              {b.detail}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
