/**
 * Narrative content: About, Ideas & Experiments, Beyond the Code.
 * Nothing here claims an outcome that is not demonstrable in `projects.ts`.
 */

export const about = {
  lead:
    "I teach mathematics. I also build the software my classroom needs — and somewhere along the way those stopped being two separate things.",
  paragraphs: [
    "My training is in mathematics education, and that is still how I think. Teaching mathematics is mostly the work of taking something abstract and finding the representation that makes it click — the right diagram, the right example, the right order to meet the ideas in. Building software turns out to be the same job with a different medium.",
    "The route into technology was not a career change; it was a series of problems I could not leave alone. Marking 160-question answer sheets by hand. Reconciling attendance, participation and chapter scores into one report card every semester. Watching a well-run exam period come apart because the schedule lived in one file and the question bank in another. Each of those became something I built — an OMR pipeline, a teacher dashboard, a full examination platform.",
    "AI entered the same way. Not as a topic to have opinions about, but because a survey of 200 student responses needed to become a decision about which habit to intervene on first, and because I wanted to know whether an agent could sit on a stream of unverified claims and actually keep score. Both of those are shipped and running. Neither of them is a chatbot.",
    "What I am building toward is narrow and specific: digital tools for education that are good enough that the people using them stop noticing them. Not a platform for everyone — the systems on this site were built for real schools, with real constraints, by someone who has to use them on Monday morning.",
  ],
  pillars: [
    {
      title: "Education",
      detail:
        "Mathematics teacher, homeroom teacher and olympiad coach. The source of every problem worth solving here.",
    },
    {
      title: "Technology",
      detail:
        "Full-stack web development — React, Next.js, TypeScript, Supabase — shipped to production and used by schools.",
    },
    {
      title: "Artificial Intelligence",
      detail:
        "Applied AI: Gemini-driven intervention analysis, on-device ML, computer vision for assessment, agent architecture.",
    },
    {
      title: "Entrepreneurship",
      detail:
        "Taking the same discipline beyond the classroom — products, prototypes and ideas tested in public rather than kept in a notebook.",
    },
  ],
} as const;

export interface Experiment {
  title: string;
  kind: "Prototype" | "Concept" | "Experiment" | "In progress";
  detail: string;
  status: string;
}

/**
 * Ideas & Experiments — explicitly separated from shipped products.
 * These are either unfinished, unverified, or deliberately scoped as tests.
 */
export const experiments: Experiment[] = [
  {
    title: "Agents that keep score",
    kind: "Experiment",
    detail:
      "Starlight runs continuously and treats every claim that arrives in chat as something to be logged and simulated, never acted on. The interesting question is not whether an agent can respond — it is whether one can hold a position honestly over months. Still running; still being judged.",
    status: "Running · 344 tests passing",
  },
  {
    title: "AI as the last step, not the first",
    kind: "Concept",
    detail:
      "In KAIH, the analysis isolates the gap and only then does Gemini propose the intervention. Inverting that — asking the model to find the problem — produced worse and less defensible answers. I want to test this pattern on more school data before claiming it generalises.",
    status: "Validated once, in one dashboard",
  },
  {
    title: "Assessment that reads imperfect paper",
    kind: "In progress",
    detail:
      "The OMR pipeline already reads answer sheets with no corner markers, skewed and badly lit. The open question is whether the same grid-reconstruction approach holds across sheet layouts it has never seen, without a template per school.",
    status: "Working on real SNBT sheets; generality untested",
  },
  {
    title: "Learning media without a platform",
    kind: "Concept",
    detail:
      "Sixteen interactive modules published as standalone pages, no LMS, no login, no account. A teacher shares a link and it works. I think the LMS is the wrong unit of distribution for most classroom material, and the collection is the argument.",
    status: "16 modules live",
  },
  {
    title: "A services marketplace for Sidoarjo",
    kind: "Prototype",
    detail:
      "To Help models what local on-demand services could look like with escrow-style payment states and arrival codes. It is a demonstration with fictional data in localStorage — no database, no payments, no identity verification. The interface question is answered; the business question is not.",
    status: "Interactive prototype only",
  },
  {
    title: "Classroom tooling that fits what schools already pay for",
    kind: "Experiment",
    detail:
      "Several tools here run on Google Apps Script with Sheets as the store, because schools already have Workspace and adding a backend means adding a bill and an account to manage. Testing how far that constraint can be pushed before it breaks.",
    status: "Four tools built this way",
  },
];

export const beyondTheCode = [
  {
    title: "Teaching",
    detail:
      "The classroom is the lab. Every system here was tested against a real timetable, a real grading policy, and students who notice immediately when something does not work.",
  },
  {
    title: "Problem solving",
    detail:
      "A mathematics habit: when the obvious approach fails, the constraint is usually the clue. No corner markers on the answer sheet turned out to mean the table border was the better fiducial.",
  },
  {
    title: "Creativity",
    detail:
      "Instructional design, interaction design, 3D visualisation, H5P game maps. Finding the representation that makes an abstract idea land is the same work in a lesson and in an interface.",
  },
  {
    title: "Entrepreneurship",
    detail:
      "Building beyond what the job requires — products, landing pages, prototypes — and shipping them publicly rather than keeping them as plans.",
  },
  {
    title: "Continuous learning",
    detail:
      "Von Neumann architecture, Web MIDI, Rasch scoring, OpenCV, agent orchestration. The degree was the start of the reading list, not the end of it.",
  },
  {
    title: "Social impact",
    detail:
      "Coming from a family with little, I know what access to education is worth. Tools that make good teaching cheaper to deliver are the most useful thing I know how to build.",
  },
] as const;
