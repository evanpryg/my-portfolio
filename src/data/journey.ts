import type { L } from "./types";

/**
 * Achievements shown directly under the hero.
 * Source: the personal-branding deck in "WEBAPP PORTFOLIO".
 * CONFIRM each one. Add `proofUrl` (certificate link) to make it clickable,
 * or delete the entry if it is not accurate.
 */
export const achievements: { year: string; title: L; proofUrl?: string }[] = [
  { year: "2025", title: { id: "Juara 1 Guru Berprestasi Tingkat Kota", en: "1st Place, City Outstanding Teacher" } },
  { year: "2024", title: { id: "Google Certified Educator Level 2", en: "Google Certified Educator Level 2" } },
  { year: "2024", title: { id: "Finalis Inovasi Pembelajaran Digital", en: "Finalist, Digital Learning Innovation" } },
  { year: "2023–2024", title: { id: "Pembina Olimpiade Matematika (OSNK)", en: "Mathematics Olympiad Coach (OSNK)" } },
];

export const journey: { period: L; title: L; detail: L }[] = [
  { period: { id: "Pendidikan", en: "Education" },
    title: { id: "S1 Pendidikan Matematika", en: "Bachelor's in Mathematics Education" },
    detail: { id: "Gelar S.Pd.", en: "S.Pd. degree." } },
  { period: { id: "Mengajar", en: "Teaching" },
    title: { id: "Guru Matematika & Wali Kelas", en: "Mathematics & Homeroom Teacher" },
    detail: { id: "Juga membina olimpiade matematika.", en: "Also coaching the mathematics olympiad." } },
  { period: { id: "Juni – Oktober 2026", en: "June – October 2026" },
    title: { id: "16 media pembelajaran interaktif", en: "16 interactive learning modules" },
    detail: { id: "Matematika, SAT Math, dan Informatika.", en: "Mathematics, SAT Math and informatics." } },
  { period: { id: "Juli – Agustus 2026", en: "July – August 2026" },
    title: { id: "Sistem untuk sekolah", en: "School systems" },
    detail: { id: "TeachMate, CodeQuest, ExamOS, dan manajemen laboratorium.", en: "TeachMate, CodeQuest, ExamOS and laboratory management." } },
  { period: { id: "Oktober – Desember 2026", en: "October – December 2026" },
    title: { id: "Produk web dan AI", en: "Web products and AI" },
    detail: { id: "Serasi, PianoKu, To Help, KAIH, dan Starlight.", en: "Serasi, PianoKu, To Help, KAIH and Starlight." } },
];
