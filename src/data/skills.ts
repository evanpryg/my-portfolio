import type { L } from "./types";

/** Only technologies that appear in a project in projects.ts. */
export const skillGroups: { name: L; items: string[] }[] = [
  { name: { id: "Antarmuka", en: "Frontend" }, items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Three.js", "HTML & CSS"] },
  { name: { id: "Data & Server", en: "Data & Backend" }, items: ["Supabase", "PostgreSQL", "Python", "PHP & MySQL"] },
  { name: { id: "AI & Otomasi", en: "AI & Automation" }, items: ["Gemini AI", "OpenCV / OMR", "Google Apps Script", "Telegram Bot"] },
  { name: { id: "Teknologi Pendidikan", en: "EdTech" }, items: ["H5P & Lumi", "IRT / Rasch", "Gamification", "Instructional design"] },
];
