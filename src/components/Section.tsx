import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { AnimatedText } from "./AnimatedText";
import { Reveal } from "./Reveal";

interface SectionProps {
  id: string;
  eyebrow: string;
  /** Plain string so it can be revealed word by word. */
  title: string;
  lead?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Renders the hairline divider above the section. */
  divider?: boolean;
}

export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  className,
  divider = true,
}: SectionProps) {
  return (
    <section id={id} className={cn("relative scroll-mt-24", className)}>
      {divider && (
        <div className="shell">
          <div className="hairline" />
        </div>
      )}
      <div className="shell py-20 sm:py-28 lg:py-36">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
        <AnimatedText
          as="h2"
          text={title}
          by="word"
          stagger={0.04}
          className="mt-4 block max-w-4xl text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.02em] sm:text-4xl lg:text-5xl"
        />
        {lead && (
          <Reveal delay={0.12}>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-secondary sm:text-lg">
              {lead}
            </p>
          </Reveal>
        )}
        <div className="mt-12 sm:mt-16">{children}</div>
      </div>
    </section>
  );
}
