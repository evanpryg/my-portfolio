import type { Lang } from "@/data/types";
import { About } from "./About";
import { ContactField } from "./ContactField";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { ProjectIndex } from "./ProjectIndex";
import { RecordTable } from "./RecordTable";
import { SelectedWork } from "./SelectedWork";

export function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <Hero lang={lang} otherHref={lang === "id" ? "/en" : "/"} />
      <SelectedWork lang={lang} />
      <ProjectIndex lang={lang} />
      <RecordTable lang={lang} />
      <About lang={lang} />
      <ContactField lang={lang} />
      <Footer lang={lang} />
    </>
  );
}
