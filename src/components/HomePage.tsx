import { ui } from "@/data/i18n";
import type { Lang } from "@/data/types";
import { Contact } from "./Contact";
import { Hero } from "./Hero";
import { Section } from "./Section";
import { About, Achievements, Journey } from "./Sections";
import { Work } from "./Work";

export function HomePage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <>
      <Hero lang={lang} />
      <Achievements lang={lang} />
      <Section id="work" eyebrow={t.workEyebrow} title={t.workTitle} divider={false}>
        <Work lang={lang} />
      </Section>
      <Section id="about" eyebrow={t.aboutEyebrow} title={t.aboutTitle}>
        <About lang={lang} />
      </Section>
      <Section id="journey" eyebrow={t.journeyEyebrow} title={t.journeyTitle}>
        <Journey lang={lang} />
      </Section>
      <section id="contact" className="shell scroll-mt-24 py-16 sm:py-24">
        <Contact lang={lang} />
      </section>
    </>
  );
}
