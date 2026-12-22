import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { about, captions, type Seg } from "@/data/content";
import { ui } from "@/data/i18n";
import { profile } from "@/data/profile";
import type { Lang } from "@/data/types";
import { Split } from "./Split";

/** Portrait in a tinted frame on the left, the statement on the right. */
export function About({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const plain = about[lang]
    .map((s: Seg) => (typeof s === "string" ? s : s.t))
    .join("")
    .replace(/\s+/g, " ")
    .trim();
  const words = plain.split(" ");

  return (
    <section id="about" className="edge scroll-mt-20 py-16 sm:py-24">
      <div className="grid gap-10 sm:grid-cols-12 sm:gap-8">
        <figure data-reveal="img" className="order-2 sm:order-1 sm:col-span-5 lg:col-span-4">
          <div className="frame relative aspect-[4/5] overflow-hidden bg-surface">
            <Image
              src="/assets/portrait-v2.png"
              alt={`Portrait of ${profile.name}`}
              fill
              sizes="(min-width:640px) 34vw, 92vw"
              className="object-cover object-top"
            />
          </div>
          <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-surface-2 pb-4">
            <span>
              <span className="block font-semibold">{profile.name}</span>
              <span className="block text-[length:var(--step-small)] text-muted">{captions.portrait[lang]}</span>
            </span>
            <a href="#contact" className="text-[length:var(--step-small)] font-semibold underline underline-offset-4 hover:text-accent">
              {t.connect}
            </a>
          </figcaption>
        </figure>

        <div className="order-1 sm:order-2 sm:col-span-7 sm:pt-4 lg:col-span-7 lg:col-start-6">
          <h2 data-reveal="split" className="display text-[length:var(--step-head)]">
            <Split text={t.aboutHead1} />
            <br />
            <Split text={t.aboutHead2} from={2} />
          </h2>
          <p className="lit mt-6 max-w-[62ch] text-[length:var(--step-body)] leading-[1.7]">
            {words.map((w, i) => (
              <span key={i} style={{ "--at": (i / words.length).toFixed(3) } as React.CSSProperties}>{w} </span>
            ))}
          </p>
          <a href="#how" className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-[length:var(--step-small)] font-semibold text-accent">
            {t.howTitle}
            <ArrowDown size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
