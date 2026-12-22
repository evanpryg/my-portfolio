import { About } from "@/components/About";
import { BackToTop } from "@/components/BackToTop";
import { Beyond } from "@/components/Beyond";
import { CaseStudies } from "@/components/CaseStudies";
import { Contact } from "@/components/Contact";
import { Experiments } from "@/components/Experiments";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Nav } from "@/components/Nav";
import { Section } from "@/components/Section";
import { Skills } from "@/components/Skills";
import { Work } from "@/components/Work";
import { caseStudyProjects, projects } from "@/data/projects";

export default function Home() {
  const liveCount = projects.filter((p) => p.status === "Live").length;

  return (
    <>
      <Nav />

      <main id="main">
        {/* 1 — Hero */}
        <Hero />

        {/* 2 — About */}
        <Section
          id="about"
          eyebrow="About"
          title="A mathematics teacher who builds the tools the classroom needs."
          divider={false}
        >
          <About />
        </Section>

        {/* 3 — Featured Projects */}
        <Section
          id="work"
          eyebrow="Selected work"
          title="Projects, shipped and in progress."
          lead={`${projects.length} projects across education technology, interactive learning media, applied AI and digital products — ${liveCount} of them live and publicly reachable. Every status below reflects what the project actually is today.`}
        >
          <Work />
        </Section>

        {/* 4 — Case Studies */}
        <Section
          id="case-studies"
          eyebrow="Case studies"
          title="The reasoning behind the build."
          lead={`${caseStudyProjects.length} projects written up in full: the problem, the objectives, the process, what shipped, and what I would do differently.`}
        >
          <CaseStudies />
        </Section>

        {/* 5 — Professional Journey */}
        <Section
          id="journey"
          eyebrow="Journey"
          title="From the classroom outward."
          lead="Education, teaching, recognition and the build milestones that followed — dated from repository history where applicable."
        >
          <Journey />
        </Section>

        {/* 6 — Skills & Technologies */}
        <Section
          id="skills"
          eyebrow="Skills & technologies"
          title="What I actually build with."
          lead="Every technology listed here appears in at least one project above. No proficiency bars — the projects are the evidence."
        >
          <Skills />
        </Section>

        {/* 7 — Ideas & Experiments */}
        <Section
          id="experiments"
          eyebrow="Ideas & experiments"
          title="Unfinished, on purpose."
          lead="Prototypes, open questions and working theories — kept deliberately separate from the shipped products above."
        >
          <Experiments />
        </Section>

        {/* 8 — Beyond the Code */}
        <Section
          id="beyond"
          eyebrow="Beyond the code"
          title="What carries across."
          lead="The habits that show up in a lesson plan and in a pull request alike."
        >
          <Beyond />
        </Section>

        {/* 9 — Contact */}
        <section id="contact" className="scroll-mt-24">
          <div className="shell">
            <div className="hairline" />
          </div>
          <div className="shell py-20 sm:py-28">
            <Contact />
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
