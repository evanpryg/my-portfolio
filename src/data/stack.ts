import type { L } from "./types";

/**
 * The tools behind the projects in `projects.ts`. `icon` is a
 * simple-icons export name; anything without one falls back to a monogram.
 */
export interface Tool {
  name: string;
  icon?: string;
}

export const stack: { name: L; items: Tool[] }[] = [
  {
    name: { id: "Bahasa & web", en: "Languages & web" },
    items: [
      { name: "JavaScript", icon: "siJavascript" },
      { name: "TypeScript", icon: "siTypescript" },
      { name: "Python", icon: "siPython" },
      { name: "HTML", icon: "siHtml5" },
      { name: "CSS", icon: "siCss" },
      { name: "PHP", icon: "siPhp" },
    ],
  },
  {
    name: { id: "Frontend", en: "Frontend" },
    items: [
      { name: "React", icon: "siReact" },
      { name: "Next.js", icon: "siNextdotjs" },
      { name: "Tailwind CSS", icon: "siTailwindcss" },
      { name: "Vite", icon: "siVite" },
      { name: "Three.js", icon: "siThreedotjs" },
      { name: "Motion", icon: "siFramer" },
    ],
  },
  {
    name: { id: "Data & server", en: "Data & backend" },
    items: [
      { name: "Supabase", icon: "siSupabase" },
      { name: "PostgreSQL", icon: "siPostgresql" },
      { name: "Node.js", icon: "siNodedotjs" },
      { name: "Flask", icon: "siFlask" },
      { name: "MySQL", icon: "siMysql" },
      { name: "SQLite", icon: "siSqlite" },
    ],
  },
  {
    name: { id: "AI & otomasi", en: "AI & automation" },
    items: [
      { name: "Gemini AI", icon: "siGooglegemini" },
      { name: "OpenCV", icon: "siOpencv" },
      { name: "Google Apps Script", icon: "siGoogleappsscript" },
      { name: "Telegram Bot", icon: "siTelegram" },
      { name: "OBS Studio", icon: "siObsstudio" },
      { name: "IRT / Rasch" },
    ],
  },
  {
    name: { id: "Pendidikan & rilis", en: "Education & delivery" },
    items: [
      { name: "H5P / Lumi" },
      { name: "Vercel", icon: "siVercel" },
      { name: "Netlify", icon: "siNetlify" },
      { name: "GitHub Pages", icon: "siGithub" },
      { name: "Leaflet", icon: "siLeaflet" },
      { name: "Recharts" },
    ],
  },
];
