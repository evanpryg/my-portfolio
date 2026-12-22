export type ProjectStatus = "Live" | "Prototype" | "Development" | "Archived";

export type ProjectCategory =
  | "EdTech Platform"
  | "Interactive Learning Media"
  | "AI & Automation"
  | "Web Product"
  | "Tools & Systems";

export interface CaseStudy {
  overview: string;
  problem: string;
  objectives: string[];
  role: string;
  process: { title: string; detail: string }[];
  keyFeatures: string[];
  outcomes: string[];
  lessons: string[];
}

export interface Project {
  id: string;
  name: string;
  slug: string;
  category: ProjectCategory;
  /** One-line description used on the card. */
  description: string;
  /** Longer description used in the detail view. */
  longDescription: string;
  /** The problem the project addresses. */
  problem: string;
  /** What Evan personally built / contributed. */
  contribution: string;
  technologies: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  thumbnail: string | null;
  gallery: string[];
  status: ProjectStatus;
  featured: boolean;
  caseStudy: CaseStudy | null;
  /** Shown as a small note on the detail view, e.g. collaboration credit. */
  note?: string;
  year?: string;
}
