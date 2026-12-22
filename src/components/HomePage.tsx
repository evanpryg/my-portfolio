import type { Lang } from "@/data/types";
import { About } from "./About";
import { ContactField } from "./ContactField";
import { Contributions } from "./Contributions";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { HowIWork } from "./HowIWork";
import { Marquee } from "./Marquee";
import { Nav } from "./Nav";
import { Projects } from "./Projects";
import { RecordTable } from "./RecordTable";
import { Stack } from "./Stack";

export function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <Nav lang={lang} otherHref={lang === "id" ? "/en" : "/"} />
      <main id="main">
        <Hero lang={lang} />
        <Marquee lang={lang} />
        <About lang={lang} />
        <HowIWork lang={lang} />
        <Contributions lang={lang} />
        <Stack lang={lang} />
        <Projects lang={lang} />
        <RecordTable lang={lang} />
        <ContactField lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
