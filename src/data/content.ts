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
    " di antaranya ada di halaman ini.",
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
    " of them are on this page.",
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
