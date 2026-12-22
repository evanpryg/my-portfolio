import type { CategoryKey, L } from "./types";

/** Display order of the project groups. */
export const categories: { key: CategoryKey; name: L; blurb: L }[] = [
  { key: "school",
    name: { id: "Sistem Sekolah", en: "School Systems" },
    blurb: { id: "Ujian, penilaian, dan administrasi.", en: "Exams, grading and administration." } },
  { key: "media",
    name: { id: "Media Pembelajaran", en: "Learning Media" },
    blurb: { id: "Modul interaktif Matematika, SAT, dan Informatika.", en: "Interactive maths, SAT and informatics modules." } },
  { key: "ai",
    name: { id: "AI & Otomasi", en: "AI & Automation" },
    blurb: { id: "Analisis data dan agen pribadi.", en: "Data analysis and a personal agent." } },
  { key: "product",
    name: { id: "Produk Web", en: "Web Products" },
    blurb: { id: "Aplikasi di luar ruang kelas.", en: "Apps beyond the classroom." } },
  { key: "personal",
    name: { id: "Alat Pribadi", en: "Personal Tools" },
    blurb: { id: "Dibuat untuk dipakai sendiri.", en: "Built for my own use." } },
];
