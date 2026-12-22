import { about } from "@/data/content";
import { profile } from "@/data/profile";
import { AnimatedText } from "./AnimatedText";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-20">
      <div>
        <AnimatedText
          as="p"
          text={about.lead}
          by="word"
          stagger={0.025}
          className="block text-pretty text-xl font-medium leading-[1.45] tracking-[-0.015em] text-primary sm:text-2xl"
        />
        <div className="mt-8 space-y-5">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.05 + i * 0.04}>
              <p className="text-pretty text-[15px] leading-[1.75] text-secondary sm:text-base">
                {p}
              </p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {about.pillars.map((p, i) => (
          <Reveal key={p.title} delay={0.08 + i * 0.05}>
            <div className="rounded-xl border border-line bg-surface/40 p-5 transition-colors hover:border-accent/30 hover:bg-surface/70">
              <div className="flex items-baseline gap-3">
                <span className="text-[11px] font-semibold tabular-nums text-accent/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[15px] font-semibold tracking-[-0.01em]">{p.title}</h3>
              </div>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-secondary">{p.detail}</p>
            </div>
          </Reveal>
        ))}
        <Reveal delay={0.3}>
          <div className="rounded-xl border border-line bg-base p-5">
            <p className="eyebrow">Education</p>
            <p className="mt-2 text-[14px] font-medium text-primary">{profile.education}</p>
            <p className="mt-3 eyebrow">Based in</p>
            <p className="mt-2 text-[14px] font-medium text-primary">{profile.location}</p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
