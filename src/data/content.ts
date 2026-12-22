import type { L } from "./types";

/**
 * The about passage, written as segments so phrases can carry a flat
 * highlighter fill. 110–160 words, per the direction's about blueprint.
 */
export type Seg = string | { t: string; mark: 1 | 2 | 3 } | { t: string; cta: true };

export const about: Record<"id" | "en", Seg[]> = {
  id: [
    { t: "Moh. Evan Prayoga", mark: 1 },
    " mengajar matematika di Sidoarjo. Latar belakangnya ",
    { t: "pendidikan matematika", mark: 2 },
    ", dan cara berpikirnya tidak berubah ketika pekerjaannya pindah ke layar: mengajar adalah pekerjaan mencari bentuk penyajian yang membuat hal abstrak tiba-tiba masuk akal, dan menulis perangkat lunak ternyata pekerjaan yang sama dengan bahan yang berbeda. Teknologi ia pelajari dari masalah yang tidak bisa ia tinggalkan: mengoreksi ",
    { t: "ratusan lembar jawaban", mark: 3 },
    " satu per satu, merekap nilai dan presensi dari berkas yang terpisah-pisah, menata jadwal ujian yang selalu berantakan di menit terakhir. Masing-masing berakhir menjadi sesuatu yang ia bangun sendiri: ",
    { t: "pemindai LJK", mark: 2 },
    ", dasbor guru, sistem ujian sekolah. ",
    { t: "Tiga puluh enam", mark: 1 },
    " di antaranya ada di halaman ini. ",
    { t: "Mari bicara.", cta: true },
  ],
  en: [
    { t: "Moh. Evan Prayoga", mark: 1 },
    " teaches mathematics in Sidoarjo. His training is in ",
    { t: "mathematics education", mark: 2 },
    ", and that way of thinking did not change when the work moved to a screen: teaching is the job of finding the representation that makes something abstract suddenly make sense, and writing software turns out to be the same job in a different material. He learned the technology from problems he could not leave alone: marking ",
    { t: "hundreds of answer sheets", mark: 3 },
    " by hand, reconciling grades and attendance held in separate files, rebuilding an exam timetable that fell apart at the last minute. Each of them became something he built himself: ",
    { t: "an answer-sheet scanner", mark: 2 },
    ", a teacher's dashboard, a school examination system. ",
    { t: "Thirty-six", mark: 1 },
    " of them are on this page. ",
    { t: "Let’s talk.", cta: true },
  ],
};

/** Technologies, as one paragraph of names. Each appears in a project. */
export const technologies = [
  "React", "Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL",
  "Python", "OpenCV", "Three.js", "Gemini AI", "Google Apps Script", "H5P",
  "PHP", "MySQL", "Telegram Bot", "IRT / Rasch",
];

export const captions: Record<string, L> = {
  chalkboard: {
    id: "Siswa mempelajari sebuah persamaan di papan tulis, fotografer tak dikenal.",
    en: "Students study an equation on a chalk board, photographer unknown.",
  },
  geometria: {
    id: "Geometria, lembar 24 dari seri Arts and Sciences, ukiran sekitar 1465.",
    en: "Geometria, plate 24 from the Arts and Sciences series, engraved c. 1465.",
  },
  portrait: {
    id: "Evan Prayoga, Sidoarjo.",
    en: "Evan Prayoga, Sidoarjo.",
  },
};

/** Footer credit line for the found pictures. */
export const credits = [
  {
    text: "“Students study an equation on a chalk board” by simpleinsomnia, CC BY 2.0, via Flickr",
    href: "https://www.flickr.com/photos/95329455@N02/11125348744",
  },
  {
    text: "“Geometry, plate 24 from Arts and Sciences” by Master of the E-Series Tarocchi, c. 1465, public domain, via Art Institute of Chicago",
    href: "https://www.artic.edu/artworks/11462",
  },
];

/**
 * How the work gets done. Every step is visible in the repositories:
 * the docs/ folders, the RLS migrations, the pgTAP tests, the phase notes
 * in the READMEs. Nothing here is aspirational.
 */
export const steps: { title: L; detail: L; flow: { id: string[]; en: string[] } }[] = [
  {
    title: { id: "Mulai dari masalah kelas", en: "Start from a classroom problem" },
    flow: { id: ["Masalah di kelas", "Alat yang dipakai Senin"], en: ["A classroom problem", "A tool used on Monday"] },
    detail: {
      id: "Setiap sistem di halaman ini lahir dari pekerjaan yang saya lakukan sendiri tiap minggu: mengoreksi lembar jawaban, merekap nilai, menata jadwal ujian. Saya tidak membangun sesuatu yang tidak akan saya pakai hari Senin.",
      en: "Every system here began as work I do myself each week: marking answer sheets, reconciling grades, arranging exam schedules. I do not build what I will not use on Monday.",
    },
  },
  {
    title: { id: "Tulis dulu, baru kode", en: "Write it down before writing code" },
    flow: { id: ["PRD", "Model data", "Hak akses", "Kode"], en: ["PRD", "Data model", "Permissions", "Code"] },
    detail: {
      id: "PRD, model data, dan matriks hak akses ditulis lebih dulu dan disimpan di repositori sebagai acuan. Pada ExamOS dan CodeQuest, dokumen itulah yang dianggap benar ketika kode dan rencana berselisih.",
      en: "The PRD, the data model and the permissions matrix come first and live in the repository. In ExamOS and CodeQuest those documents are the source of truth when the code and the plan disagree.",
    },
  },
  {
    title: { id: "Amankan di basis datanya", en: "Enforce it in the database" },
    flow: { id: ["Kebijakan RLS", "Uji pgTAP", "Terbukti terisolasi"], en: ["RLS policy", "pgTAP test", "Isolation proven"] },
    detail: {
      id: "Isolasi antar guru dan antar siswa ditegakkan lewat row-level security di PostgreSQL, bukan hanya di antarmuka, lalu dibuktikan dengan uji pgTAP. Antarmuka bisa salah; kebijakan basis data tidak boleh.",
      en: "Isolation between teachers, and between students, is enforced by row-level security in PostgreSQL rather than in the interface, then proven with pgTAP tests. An interface can be wrong; a database policy must not be.",
    },
  },
  {
    title: { id: "Kirim bertahap", en: "Ship in phases" },
    flow: { id: ["Fase 1", "Fase 2", "Fase 3", "Dipakai sekolah"], en: ["Phase 1", "Phase 2", "Phase 3", "In use at school"] },
    detail: {
      id: "Setiap fase meninggalkan sesuatu yang benar-benar bisa dipakai sekolah, dan bagian yang belum selesai ditandai apa adanya. Itu sebabnya status di daftar proyek ditulis jujur: tayang, dikembangkan, atau purwarupa.",
      en: "Each phase leaves something a school can actually use, and anything unfinished is labelled as such. That is why the status in the project list is written plainly: live, in development, or prototype.",
    },
  },
];
