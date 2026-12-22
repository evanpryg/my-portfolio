import { FlaskConical } from "lucide-react";
import { experiments } from "@/data/content";
import { Reveal } from "./Reveal";

const KIND_TONE: Record<string, string> = {
  Prototype: "border-violet-400/25 bg-violet-400/10 text-violet-300",
  Concept: "border-sky-400/25 bg-sky-400/10 text-sky-300",
  Experiment: "border-accent/25 bg-accent/10 text-accent",
  "In progress": "border-amber-400/25 bg-amber-400/10 text-amber-300",
};

export function Experiments() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {experiments.map((e, i) => (
        <Reveal key={e.title} delay={Math.min(i, 5) * 0.05} className="h-full">
          <article className="flex h-full flex-col rounded-2xl border border-line bg-surface/40 p-6 transition-colors hover:border-accent/30 hover:bg-surface/70 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <FlaskConical size={17} className="mt-0.5 shrink-0 text-accent" />
              <span
                className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] ${
                  KIND_TONE[e.kind] ?? "border-line bg-base text-secondary"
                }`}
              >
                {e.kind}
              </span>
            </div>
            <h3 className="mt-4 text-pretty text-[17px] font-semibold leading-snug tracking-[-0.01em]">
              {e.title}
            </h3>
            <p className="mt-3 flex-1 text-pretty text-[14px] leading-relaxed text-secondary">
              {e.detail}
            </p>
            <p className="mt-5 border-t border-line pt-4 text-[11.5px] font-medium uppercase tracking-[0.1em] text-secondary/80">
              {e.status}
            </p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
