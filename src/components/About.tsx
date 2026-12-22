import Image from "next/image";
import { about, captions, type Seg } from "@/data/content";
import { ui } from "@/data/i18n";
import type { Lang } from "@/data/types";

const MARK = { 1: "bg-mark-1", 2: "bg-mark-2", 3: "bg-mark-3" } as const;

/** "Two columns, highlighted words" — the passage is the largest text here. */
export function About({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const segs = about[lang];

  return (
    <section id="about" className="edge scroll-mt-6 pt-28 sm:pt-40">
      <h2 data-reveal className="chapter">{t.aboutTitle}</h2>

      <p data-reveal className="mt-8 text-[length:var(--step-lead)] leading-[1.35] [hyphens:auto] sm:mt-10 sm:columns-2 sm:gap-8 sm:text-justify">
        {segs.map((s: Seg, i) =>
          typeof s === "string" ? (
            <span key={i}>{s}</span>
          ) : "cta" in s ? (
            <a key={i} href="#contact" className="marked ml-[0.35em] bg-accent text-accent-ink">
              {s.t}
            </a>
          ) : (
            <span key={i} className={`marked ${MARK[s.mark]} text-ink`}>{s.t}</span>
          ),
        )}
      </p>

      {/* The two archive pictures and the portrait, large and few. */}
      <div className="mt-20 grid gap-10 sm:mt-28 sm:grid-cols-12 sm:items-end sm:gap-6">
        <figure data-reveal className="sm:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src="/assets/found/chalkboard.jpg" alt="Three students and a teacher at a blackboard covered in equations." fill sizes="(min-width:640px) 40vw, 92vw" className="drift object-cover" />
          </div>
          <figcaption className="mt-3 text-[length:var(--step-small)] text-muted">{captions.chalkboard[lang]}</figcaption>
        </figure>

        <figure data-reveal style={{ "--d": "120ms" } as React.CSSProperties} className="sm:col-span-3 sm:col-start-7">
          <div className="relative aspect-[3/5] overflow-hidden">
            <Image src="/assets/found/geometria.jpg" alt="An engraving of Geometria holding a compass beside a circle, a square and a triangle." fill sizes="(min-width:640px) 24vw, 92vw" className="drift object-cover" />
          </div>
          <figcaption className="mt-3 text-[length:var(--step-small)] text-muted">{captions.geometria[lang]}</figcaption>
        </figure>

        <figure data-reveal style={{ "--d": "240ms" } as React.CSSProperties} className="sm:col-span-3 sm:col-start-10">
          <Image src="/assets/portrait-paper.png" alt="Portrait of Moh. Evan Prayoga." width={1000} height={1522} sizes="(min-width:640px) 24vw, 70vw" className="on-paper h-auto w-[70%] sm:w-full" />
          <figcaption className="mt-3 text-[length:var(--step-small)] text-muted">{captions.portrait[lang]}</figcaption>
        </figure>
      </div>
    </section>
  );
}
