import type { Project } from "./types";

/**
 * Interactive Learning Media (Media Pembelajaran Interaktif).
 *
 * Sixteen self-contained interactive modules, each published as its own
 * repository and served live on GitHub Pages. Every `liveUrl` below returned
 * HTTP 200 when verified. Titles are taken from each page's own <title>.
 *
 * They share a shape, so they are generated from a table rather than written
 * out longhand — the resulting objects are ordinary `Project` entries and the
 * UI treats them exactly like any other project.
 */

interface MediaSeed {
  repo: string;
  name: string;
  slug: string;
  subject: "Mathematics" | "SAT Math" | "Informatics";
  summary: string;
  detail: string;
  thumb: string | null;
  tech?: string[];
  featured?: boolean;
}

const seeds: MediaSeed[] = [
  {
    repo: "mpibarisanderet",
    name: "Sequences & Series — Interactive Game Map",
    slug: "mpi-sequences-series",
    subject: "Mathematics",
    summary:
      "Gamified learning module on arithmetic and geometric sequences, built as an H5P game map students navigate stage by stage.",
    detail:
      "The largest module in the collection: an H5P Game Map that turns sequences and series into a navigable board, where each stage unlocks the next. Authored with Lumi and published as standalone H5P content on GitHub Pages, so it runs without any learning-management system behind it.",
    thumb: "/assets/projects/mpi-barisan-deret.png",
    tech: ["H5P", "Lumi", "HTML", "JavaScript", "GitHub Pages"],
    featured: true,
  },
  {
    repo: "mpipermutasikombinasi",
    name: "Permutations & Combinations",
    slug: "mpi-permutations-combinations",
    subject: "Mathematics",
    summary:
      "Interactive course presentation on permutations and combinations, with embedded practice at each step.",
    detail:
      "An H5P Course Presentation covering permutations and combinations, mixing explanation slides with interactive checks so students practise as they move through rather than only at the end. Authored with Lumi and self-hosted on GitHub Pages.",
    thumb: "/assets/projects/mpi-permutasi.png",
    tech: ["H5P", "Lumi", "HTML", "JavaScript", "GitHub Pages"],
  },
  {
    repo: "mpi-translasi3d",
    name: "3D Translation",
    slug: "mpi-translation-3d",
    subject: "Mathematics",
    summary: "Interactive media for teaching translation in three dimensions.",
    detail:
      "An interactive module that lets students manipulate translation in three-dimensional space directly, so the vector operation is seen rather than only computed.",
    thumb: "/assets/projects/mpi-translasi3d.png",
  },
  {
    repo: "mpi-linear-equations-and-inequalities",
    name: "Linear Equations & Inequalities in One Variable",
    slug: "mpi-linear-equations-inequalities",
    subject: "Mathematics",
    summary:
      "Interactive board covering linear equations and inequalities in one variable.",
    detail:
      "Built for SMA Progresif Bumi Shalawat: an interactive module that walks students through solving linear equations and inequalities in one variable, with the inequality sign-flip handled explicitly because it is where students most often go wrong.",
    thumb: "/assets/projects/mpi-lin-eq-ineq.png",
  },
  {
    repo: "mpi-linear-equation-word-problems",
    name: "Linear Equation Word Problems",
    slug: "mpi-linear-word-problems",
    subject: "Mathematics",
    summary:
      "Translating worded problems into linear equations, step by step.",
    detail:
      "Built for SMA Progresif Bumi Shalawat: a module focused on the step students find hardest — turning a sentence into an equation — before any solving happens.",
    thumb: "/assets/projects/mpi-word-problems.png",
  },
  {
    repo: "mpi-linear-equations-relationship",
    name: "Understanding Linear Relationships",
    slug: "mpi-linear-relationships",
    subject: "Mathematics",
    summary:
      "Interactive learning board on how linear relationships behave across table, graph and equation.",
    detail:
      "An interactive board connecting the three representations of a linear relationship — table, graph and equation — so students can see that changing one changes the others.",
    thumb: "/assets/projects/mpi-lin-relation.png",
  },
  {
    repo: "mpi-solving-system-linear-equations",
    name: "Solving Systems of Linear Equations",
    slug: "mpi-systems-linear-equations",
    subject: "SAT Math",
    summary:
      "SAT Math module on solving systems of linear equations.",
    detail:
      "An SAT-oriented interactive module covering substitution, elimination and graphical interpretation of systems of linear equations.",
    thumb: "/assets/projects/mpi-linear-systems.png",
  },
  {
    repo: "mpi-solving-systems-of-linear-inequalities",
    name: "Systems of Linear Inequalities in Two Variables",
    slug: "mpi-systems-linear-inequalities",
    subject: "SAT Math",
    summary:
      "SAT Math module on systems of linear inequalities in two variables, for Grade 10.",
    detail:
      "An interactive module covering systems of linear inequalities in two variables, with emphasis on reading the feasible region off the graph — the representation SAT questions lean on.",
    thumb: "/assets/projects/mpi-ineq-systems.png",
  },
  {
    repo: "mpi-ratios",
    name: "SAT Math — Ratios, Rates, Percentages & Unit Conversion",
    slug: "sat-ratios-rates-percentages",
    subject: "SAT Math",
    summary:
      "SAT Math module on ratios, rates, percentages and unit conversion.",
    detail:
      "An interactive SAT Math module grouping ratios, rates, percentages and unit conversion together, since SAT questions routinely combine them in a single problem.",
    thumb: "/assets/projects/mpi-ratios.png",
  },
  {
    repo: "stat",
    name: "SAT Math — Center, Spread, Shape & Data",
    slug: "sat-center-spread-shape",
    subject: "SAT Math",
    summary:
      "SAT Math statistics module on measures of center, spread and distribution shape.",
    detail:
      "An interactive statistics module covering mean, median, range, standard deviation and distribution shape as SAT questions frame them.",
    thumb: "/assets/projects/stat.png",
  },
  {
    repo: "sat-stat",
    name: "SAT Math — Displays & Scatterplots",
    slug: "sat-displays-scatterplots",
    subject: "SAT Math",
    summary:
      "Extended SAT statistics module adding data displays and scatterplot interpretation.",
    detail:
      "The extended version of the statistics module, adding data displays and scatterplot interpretation — line of best fit, association and outliers — to center, spread and shape.",
    thumb: "/assets/projects/sat-stat.png",
  },
  {
    repo: "mpi-sistem-komputer",
    name: "Introduction to Computer Systems",
    slug: "mpi-computer-systems",
    subject: "Informatics",
    summary:
      "Interactive module introducing computer systems for Informatics, Phase E.",
    detail:
      "An interactive introduction to computer systems for the Phase E Informatics curriculum, covering hardware, software and how the parts relate.",
    thumb: "/assets/projects/mpi-sistem-komputer.png",
  },
  {
    repo: "mpi-sistem-operasi",
    name: "Operating Systems & Human-Computer Interaction",
    slug: "mpi-operating-systems",
    subject: "Informatics",
    summary:
      "Interactive module on operating systems as the bridge between user and machine.",
    detail:
      "Framed as 'the bridge of interaction': an interactive module covering operating systems and human-computer interaction for Grade X Informatics.",
    thumb: "/assets/projects/mpi-sistem-operasi.png",
  },
  {
    repo: "mpi-arsitektur-von-neumann",
    name: "Von Neumann Architecture",
    slug: "mpi-von-neumann-architecture",
    subject: "Informatics",
    summary:
      "Interactive module taking students through the Von Neumann architecture.",
    detail:
      "Framed as 'piercing the heart of the computer': an interactive walk through the Von Neumann architecture — CPU, memory, bus and the fetch-decode-execute cycle.",
    thumb: "/assets/projects/mpi-von-neumann.png",
  },
  {
    repo: "mpi-algoritma-sort-and-search",
    name: "Sorting & Searching Algorithms",
    slug: "mpi-sorting-searching",
    subject: "Informatics",
    summary:
      "Interactive presentation on sorting and searching algorithms.",
    detail:
      "An interactive presentation on sorting and searching algorithms, stepping through how each one moves data rather than presenting the pseudocode alone.",
    thumb: "/assets/projects/mpi-sort-search.png",
  },
  {
    repo: "mpi-stack-queue",
    name: "Stack & Queue",
    slug: "mpi-stack-queue",
    subject: "Informatics",
    summary:
      "Interactive Informatics module on stack and queue data structures.",
    detail:
      "An interactive module on stack and queue, built around watching elements enter and leave so LIFO and FIFO become observable rather than memorised.",
    thumb: "/assets/projects/mpi-stack-queue.png",
  },
];

export const learningMedia: Project[] = seeds.map((s) => ({
  id: s.repo,
  name: s.name,
  slug: s.slug,
  category: "Interactive Learning Media",
  description: s.summary,
  longDescription: s.detail,
  problem:
    s.subject === "SAT Math"
      ? "SAT Math topics are usually practised as question banks, which drills the format without building the underlying intuition."
      : "Abstract topics taught from slides stay abstract. Students follow the explanation in class and lose it the moment they try a problem alone.",
  contribution:
    "Sole author — instructional design, interaction design and build, published as a standalone module that runs in any browser without a learning-management system.",
  technologies: s.tech ?? ["HTML", "CSS", "JavaScript", "GitHub Pages"],
  liveUrl: `https://evanpryg.github.io/${s.repo}/`,
  githubUrl: `https://github.com/evanpryg/${s.repo}`,
  thumbnail: s.thumb,
  gallery: s.thumb ? [s.thumb] : [],
  status: "Live",
  featured: s.featured ?? false,
  year: "2026",
  caseStudy: null,
}));
