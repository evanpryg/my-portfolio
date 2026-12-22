export interface JourneyEntry {
  period: string;
  title: string;
  org?: string;
  detail: string;
  kind: "education" | "teaching" | "recognition" | "building";
}

/**
 * Professional journey.
 *
 * Sources:
 *  - Education, teaching roles and recognitions: Evan's own personal-branding
 *    deck (F:\02_PROJECT\WEBAPP PORTFOLIO).
 *  - Build milestones and their dates: GitHub repository creation dates,
 *    verified via the GitHub API in December 2026.
 *
 * No dates, titles or awards here were inferred or invented.
 */
export const journey: JourneyEntry[] = [
  {
    period: "Education",
    title: "Bachelor's Degree in Mathematics Education",
    detail:
      "Trained as a mathematics educator (S.Pd.) — the foundation behind both how I teach and how I structure the systems I build.",
    kind: "education",
  },
  {
    period: "Teaching",
    title: "Mathematics Teacher & Homeroom Teacher",
    detail:
      "Teaching mathematics in the classroom and serving as homeroom teacher — the role that surfaces most of the problems the software on this site was built to solve.",
    kind: "teaching",
  },
  {
    period: "2023 — 2024",
    title: "Mathematics Olympiad Coach (OSNK)",
    detail:
      "Trained and coached students for the national science olympiad selection, with students qualifying at the city/regency level.",
    kind: "teaching",
  },
  {
    period: "2024",
    title: "Google Certified Educator, Level 2",
    detail:
      "Certified in applying Google's education tooling in classroom practice.",
    kind: "recognition",
  },
  {
    period: "2024",
    title: "Finalist — Digital Learning Innovation",
    detail: "Recognised as a finalist for innovation in digital learning.",
    kind: "recognition",
  },
  {
    period: "2025",
    title: "1st Place — Outstanding Teacher, City Level",
    detail: "Awarded first place in the city-level outstanding teacher selection.",
    kind: "recognition",
  },
  {
    period: "Jun — Oct 2026",
    title: "Interactive Learning Media series",
    org: "16 published modules",
    detail:
      "Published sixteen standalone interactive modules across mathematics, SAT Math and informatics — from H5P game maps for sequences and series through to Von Neumann architecture — each live on GitHub Pages and usable without a learning-management system.",
    kind: "building",
  },
  {
    period: "Jul — Aug 2026",
    title: "School systems: TeachMate, CodeQuest, ExamOS, Lab Management",
    detail:
      "Built four school platforms in sequence: a teacher administration dashboard, a classroom coding companion, a full examination management system, and a laboratory booking and inventory system — the last three backed by Supabase with row-level security.",
    kind: "building",
  },
  {
    period: "Oct — Dec 2026",
    title: "Products beyond the classroom: Serasi, PianoKu, To Help",
    detail:
      "Took the same stack outside education — a wedding planning platform built around a shared two-person account, a piano learning app with 3D fingering and in-browser audio-to-note AI, and an interactive prototype for a local services marketplace.",
    kind: "building",
  },
  {
    period: "Nov 2026",
    title: "KAIH Smart Analytics & AI Intervention Hub",
    org: "Tim BSH · Gemini AI × Kemendikdasmen",
    detail:
      "Built the analytics dashboard mapping 50 students across 200 survey responses and 28 indicators, with Gemini AI generating targeted interventions for the weakest habit pillars.",
    kind: "building",
  },
  {
    period: "Dec 2026",
    title: "Starlight — personal AI agent",
    detail:
      "Built a 24/7 agent on Windows commanded in plain language through Telegram: a supervisor with eight isolated workers, automatic restart, read-only market data and paper-trading simulation, verified by 344 tests.",
    kind: "building",
  },
];
