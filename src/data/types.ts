export type Lang = "id" | "en";
export type L = Record<Lang, string>;

export type ProjectStatus = "Live" | "Prototype" | "Development";
export type CategoryKey = "school" | "media" | "ai" | "product" | "personal";

export interface Project {
  slug: string;
  name: string;
  category: CategoryKey;
  /** One or two sentences. This is all the copy a project needs. */
  summary: L;
  technologies: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  /** First image is the cover. Empty when there is nothing safe to show. */
  images: string[];
  status: ProjectStatus;
  featured: boolean;
  note?: L;
}
