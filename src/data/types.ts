export type Lang = "id" | "en";
export type L = Record<Lang, string>;

export type ProjectStatus = "Live" | "Prototype" | "Development";
export type CategoryKey = "school" | "media" | "ai" | "product" | "personal";

export interface Shot { src: string; w: number; h: number }

/** Where the device sits on the field. See the layouts in cover.css. */
export type CoverLayout =
  | "window" | "window-left" | "tilt" | "low" | "stack"
  | "laptop" | "duo" | "phone" | "phones" | "tablet" | "paper";

export interface Cover {
  layout: CoverLayout;
  bg: string;
  ink: string;
  /** Exactly two short lines, phrased as an invitation. */
  title: Record<Lang, [string, string]>;
  shots: Shot[];
  /** Dark window chrome, for apps with a dark interface. */
  dark: boolean;
}

export interface Project {
  slug: string;
  name: string;
  category: CategoryKey;
  /** One or two sentences. This is all the copy a project needs. */
  summary: L;
  technologies: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  cover: Cover;
  status: ProjectStatus;
  featured: boolean;
  note?: L;
}
