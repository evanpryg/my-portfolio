import type { CategoryKey, L } from "./types";

/** Display order of the project groups. */
export const categories: { key: CategoryKey; name: L; blurb: L; tint: string }[] = [
  { key: "school", tint: "#e8f0ea",
    name: { id: "Sistem Sekolah", en: "School Systems" },
    blurb: { id: "Ujian, penilaian, dan administrasi.", en: "Exams, grading and administration." } },
  { key: "media", tint: "#f2efe7",
    name: { id: "Media Pembelajaran", en: "Learning Media" },
    blurb: { id: "Modul interaktif Matematika, SAT, dan Informatika.", en: "Interactive maths, SAT and informatics modules." } },
  { key: "ai", tint: "#e7eef1",
    name: { id: "AI & Otomasi", en: "AI & Automation" },
    blurb: { id: "Analisis data dan agen pribadi.", en: "Data analysis and a personal agent." } },
  { key: "product", tint: "#f2ebe9",
    name: { id: "Produk Web", en: "Web Products" },
    blurb: { id: "Aplikasi di luar ruang kelas.", en: "Apps beyond the classroom." } },
  { key: "personal", tint: "#ecedf0",
    name: { id: "Alat Pribadi", en: "Personal Tools" },
    blurb: { id: "Dibuat untuk dipakai sendiri.", en: "Built for my own use." } },
];
