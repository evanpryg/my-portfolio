import type { L } from "./types";

/**
 * Built from what the projects under F:\02_PROJECT actually declare, not from
 * any reference list. Sources: every package.json outside node_modules, the
 * requirements.txt files, and markers grepped across the trees — for example
 * `createClient` in 71 files, `ROW LEVEL SECURITY` in 62, `google.script.run`
 * in 20, `pyodide` in 19.
 *
 * `used` is the number of Evan's projects the tool appears in, where that was
 * countable; `icon` is a simple-icons export name, and anything without one
 * falls back to a monogram.
 */
export interface Tool {
  name: string;
  icon?: string;
  used?: number;
  /** The project this came from, when it is the only one. */
  from?: string;
}

export const stack: { name: L; note: L; items: Tool[] }[] = [
  {
    name: { id: "Antarmuka", en: "Frontend" },
    note: { id: "Dipakai di hampir semua aplikasi web.", en: "In nearly every web app here." },
    items: [
      { name: "React", icon: "siReact", used: 9 },
      { name: "TypeScript", icon: "siTypescript", used: 9 },
      { name: "Tailwind CSS", icon: "siTailwindcss", used: 7 },
      { name: "Vite", icon: "siVite", used: 5 },
      { name: "Next.js", icon: "siNextdotjs", used: 3 },
      { name: "Zustand", used: 2 },
      { name: "React Hook Form", icon: "siReacthookform", used: 2 },
      { name: "Zod", icon: "siZod", used: 2 },
      { name: "Recharts", used: 2 },
      { name: "Motion", icon: "siFramer", used: 2 },
      { name: "Three.js", icon: "siThreedotjs", from: "PianoKu" },
      { name: "Leaflet", icon: "siLeaflet", from: "Klámbi.id" },
    ],
  },
  {
    name: { id: "Basis data & server", en: "Database & backend" },
    note: {
      id: "Isolasi antar pengguna ditegakkan di PostgreSQL, bukan di antarmuka.",
      en: "Isolation between users is enforced in PostgreSQL, not in the interface.",
    },
    items: [
      { name: "Supabase", icon: "siSupabase", used: 6 },
      { name: "PostgreSQL", icon: "siPostgresql", used: 6 },
      { name: "Row Level Security", used: 6 },
      { name: "pgTAP", from: "CodeQuest" },
      { name: "FastAPI", icon: "siFastapi" },
      { name: "SQLAlchemy", icon: "siSqlalchemy" },
      { name: "Node.js", icon: "siNodedotjs" },
      { name: "Express", icon: "siExpress" },
      { name: "SQLite", icon: "siSqlite" },
      { name: "PHP", icon: "siPhp", from: "Ruang Cerita BK" },
      { name: "MySQL", icon: "siMysql", from: "Ruang Cerita BK" },
    ],
  },
  {
    name: { id: "Python & visi komputer", en: "Python & computer vision" },
    note: {
      id: "Inti pemindai LJK: membaca lembar jawaban hasil scan.",
      en: "The core of the answer-sheet scanner: reading scanned paper.",
    },
    items: [
      { name: "Python", icon: "siPython" },
      { name: "OpenCV", icon: "siOpencv", used: 3 },
      { name: "NumPy", icon: "siNumpy", used: 3 },
      { name: "PyMuPDF", used: 3 },
      { name: "RapidOCR", used: 3 },
      { name: "Pyodide", from: "PyLab" },
      { name: "openpyxl", used: 4 },
      { name: "pytest", icon: "siPytest", used: 3 },
    ],
  },
  {
    name: { id: "AI & otomasi", en: "AI & automation" },
    note: {
      id: "Model dijalankan di tempat yang paling masuk akal, termasuk di peramban.",
      en: "Models run wherever makes sense, including in the browser.",
    },
    items: [
      { name: "Gemini AI", icon: "siGooglegemini", from: "KAIH" },
      { name: "Spotify basic-pitch", icon: "siSpotify", from: "PianoKu" },
      { name: "Telegram Bot API", icon: "siTelegram", from: "Starlight" },
      { name: "Google Apps Script", icon: "siGoogleappsscript", used: 5 },
      { name: "Google Sheets", icon: "siGooglesheets", used: 5 },
      { name: "Model Context Protocol", icon: "siModelcontextprotocol" },
      { name: "Puppeteer", icon: "siPuppeteer", used: 2 },
      { name: "Playwright" },
    ],
  },
  {
    name: { id: "Media belajar & berkas", en: "Learning media & documents" },
    note: {
      id: "Yang benar-benar dipegang guru: modul, naskah, dan rekap.",
      en: "What a teacher actually handles: modules, papers and recaps.",
    },
    items: [
      { name: "H5P / Lumi", used: 16 },
      { name: "docx", from: "ExamOS" },
      { name: "jsPDF", from: "ExamOS" },
      { name: "SheetJS", used: 2 },
      { name: "QR Code", from: "Serasi" },
      { name: "Remotion", from: "Starlight" },
      { name: "IRT / Rasch", from: "Pemindai LJK" },
    ],
  },
  {
    name: { id: "Rilis & perkakas", en: "Delivery & tooling" },
    note: { id: "Semua proyek di sini berhenti di salah satu dari ini.", en: "Every project here lands on one of these." },
    items: [
      { name: "Vercel", icon: "siVercel" },
      { name: "GitHub Pages", icon: "siGithub", used: 21 },
      { name: "Netlify", icon: "siNetlify" },
      { name: "GitHub Actions", icon: "siGithubactions" },
      { name: "Capacitor", icon: "siCapacitor", from: "Klámbi.id" },
      { name: "Vitest", icon: "siVitest", used: 3 },
      { name: "ESLint", icon: "siEslint" },
    ],
  },
];
