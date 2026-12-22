/**
 * Skills & technologies.
 *
 * Every entry below appears in at least one project in `projects.ts`.
 * There are deliberately no proficiency percentages — they would be arbitrary.
 * The honest signal is which projects a technology shipped in, so each group
 * carries the project count it is drawn from.
 */
export interface SkillGroup {
  name: string;
  blurb: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    name: "Frontend",
    blurb: "What users actually touch.",
    items: [
      "React", "Next.js (App Router)", "TypeScript", "Tailwind CSS", "Vite",
      "shadcn/ui", "Motion", "Three.js", "React Three Fiber", "React Router",
      "React Hook Form", "Zod", "Zustand", "TanStack Query", "Recharts",
      "FullCalendar", "Lucide", "HTML", "CSS", "JavaScript",
    ],
  },
  {
    name: "Backend",
    blurb: "Data, access control and the rules that hold under pressure.",
    items: [
      "Supabase", "PostgreSQL", "Row Level Security", "Supabase Edge Functions",
      "Supabase Realtime", "Supabase Storage", "pgTAP", "PHP", "MySQL",
      "Python", "Flask", "SQLite",
    ],
  },
  {
    name: "Mobile",
    blurb: "Built for the device students and teachers actually carry.",
    items: [
      "Progressive Web Apps", "Mobile-first responsive design",
      "Android packaging configuration", "Web MIDI on mobile browsers",
    ],
  },
  {
    name: "Automation",
    blurb: "Work that should not need a person doing it twice.",
    items: [
      "Google Apps Script", "Google Sheets as a data layer", "GitHub Actions",
      "Telegram Bot API", "Supervisor / worker process architecture",
      "Database triggers & functions", "Excel / CSV import & export",
      ".docx and PDF generation", "OBS overlay integration",
    ],
  },
  {
    name: "AI & Emerging Tech",
    blurb: "Applied, not decorative.",
    items: [
      "Gemini AI integration", "Agent architecture (supervisor + workers)",
      "On-device ML inference (Spotify basic-pitch)", "OpenCV computer vision",
      "Optical Mark Recognition", "Offline OCR", "IRT / Rasch scoring",
      "WebGL / 3D visualisation",
    ],
  },
  {
    name: "EdTech",
    blurb: "Where the teaching and the engineering meet.",
    items: [
      "H5P & Lumi interactive content", "LMS-free interactive learning media",
      "Assessment analytics & reporting", "Rubric-based automatic scoring",
      "Gamification (XP, levels, achievements)", "Instructional design",
      "Exam lifecycle modelling", "Role-based access for school contexts",
    ],
  },
  {
    name: "Digital Products",
    blurb: "Getting it in front of people.",
    items: [
      "Vercel", "Netlify", "GitHub Pages", "SEO & Open Graph metadata",
      "Landing page design", "Product documentation (PRD, data model, scope)",
      "Design systems", "Prototyping",
    ],
  },
];
