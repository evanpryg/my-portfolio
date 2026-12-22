import type { L } from "./types";

export type RecordKind = "award" | "certificate" | "teaching" | "built";

/**
 * One record table: awards, certification, teaching and build milestones.
 *
 * Sources: the awards, certification and teaching rows come from Evan's own
 * personal-branding deck and are NOT independently verified — confirm each
 * before publishing, and add `proofUrl` to link a certificate. Build rows are
 * dated from GitHub repository creation dates.
 */
export const records: { year: string; title: L; detail: L; kind: RecordKind; proofUrl?: string }[] = [
  { year: "2026", kind: "built",
    title: { id: "Produk web dan AI", en: "Web products and AI" },
    detail: { id: "Serasi, PianoKu, To Help, KAIH, Starlight", en: "Serasi, PianoKu, To Help, KAIH, Starlight" } },
  { year: "2026", kind: "built",
    title: { id: "Empat sistem untuk sekolah", en: "Four school systems" },
    detail: { id: "TeachMate, CodeQuest, ExamOS, manajemen laboratorium", en: "TeachMate, CodeQuest, ExamOS, laboratory management" } },
  { year: "2026", kind: "built",
    title: { id: "Enam belas media pembelajaran", en: "Sixteen learning modules" },
    detail: { id: "Matematika, SAT Math, dan Informatika", en: "Mathematics, SAT Math and informatics" } },
  { year: "2025", kind: "award",
    title: { id: "Juara 1 Guru Berprestasi", en: "1st Place, Outstanding Teacher" },
    detail: { id: "Tingkat kota", en: "City level" } },
  { year: "2024", kind: "certificate",
    title: { id: "Google Certified Educator", en: "Google Certified Educator" },
    detail: { id: "Level 2", en: "Level 2" } },
  { year: "2024", kind: "award",
    title: { id: "Finalis Inovasi Pembelajaran Digital", en: "Finalist, Digital Learning Innovation" },
    detail: { id: "—", en: "—" } },
  { year: "2023", kind: "teaching",
    title: { id: "Pembina Olimpiade Matematika", en: "Mathematics Olympiad Coach" },
    detail: { id: "OSNK, hingga 2024", en: "OSNK, through 2024" } },
  { year: "—", kind: "teaching",
    title: { id: "Guru Matematika & Wali Kelas", en: "Mathematics & Homeroom Teacher" },
    detail: { id: "Sidoarjo, Jawa Timur", en: "Sidoarjo, East Java" } },
  { year: "—", kind: "certificate",
    title: { id: "S1 Pendidikan Matematika", en: "Bachelor's, Mathematics Education" },
    detail: { id: "Gelar S.Pd.", en: "S.Pd." } },
];
