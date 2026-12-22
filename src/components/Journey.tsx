import { Award, Code2, GraduationCap, Presentation } from "lucide-react";
import { journey } from "@/data/journey";
import { Reveal } from "./Reveal";

const ICONS = {
  education: GraduationCap,
  teaching: Presentation,
  recognition: Award,
  building: Code2,
} as const;

const TONE = {
  education: "text-sky-300 border-sky-400/25 bg-sky-400/10",
  teaching: "text-emerald-300 border-emerald-400/25 bg-emerald-400/10",
  recognition: "text-amber-300 border-amber-400/25 bg-amber-400/10",
  building: "text-accent border-accent/25 bg-accent/10",
} as const;

export function Journey() {
  return (
    <ol className="relative">
      {/* Spine */}
      <span
        aria-hidden
        className="absolute left-[1.1875rem] top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-line to-transparent sm:left-[1.4375rem]"
      />
      {journey.map((e, i) => {
        const Icon = ICONS[e.kind];
        return (
          <Reveal as="li" key={`${e.period}-${e.title}`} delay={Math.min(i, 6) * 0.05}>
            <div className="relative flex gap-5 pb-10 sm:gap-7">
              <span
                className={`relative z-10 grid size-10 shrink-0 place-items-center rounded-xl border backdrop-blur sm:size-12 ${TONE[e.kind]}`}
              >
                <Icon size={17} />
              </span>
              <div className="min-w-0 flex-1 pt-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary">
                  {e.period}
                </p>
                <h3 className="mt-1.5 text-pretty text-[17px] font-semibold leading-snug tracking-[-0.01em] sm:text-lg">
                  {e.title}
                </h3>
                {e.org && (
                  <p className="mt-1 text-[12.5px] font-medium text-accent">{e.org}</p>
                )}
                <p className="mt-2.5 max-w-2xl text-pretty text-[14px] leading-relaxed text-secondary">
                  {e.detail}
                </p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}
