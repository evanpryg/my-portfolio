import type { Lang } from "@/data/types";
import { About } from "./About";
import { ContactField } from "./ContactField";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { HowIWork } from "./HowIWork";
import { Marquee } from "./Marquee";
import { Nav } from "./Nav";
import { ProjectIndex } from "./ProjectIndex";
import { RecordTable } from "./RecordTable";
import { SelectedWork } from "./SelectedWork";

export function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <Nav lang={lang} otherHref={lang === "id" ? "/en" : "/"} />
      <main id="main">
        <Hero lang={lang} />
        <Marquee lang={lang} />
        <About lang={lang} />
        <SelectedWork lang={lang} />
        <HowIWork lang={lang} />
        <RecordTable lang={lang} />
        <ProjectIndex lang={lang} />
        <ContactField lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
