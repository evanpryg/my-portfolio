import { covers } from "./covers";
import type { CategoryKey, Project, ProjectStatus } from "./types";

/**
 * ADDING A PROJECT: add one `p(...)` entry here and one cover under the same
 * slug in covers.ts. Lists, counts, filters and the detail page
 * (/projects/<slug>) are all generated from the two.
 *
 * PRIVACY: never link or screenshot anything that shows real personal data
 * (students, finances). Capture screens with sample data instead.
 */
const gh = (repo: string) => `https://github.com/evanpryg/${repo}`;
const pages = (repo: string) => `https://evanpryg.github.io/${repo}/`;

function p(
  slug: string,
  name: string,
  category: CategoryKey,
  status: ProjectStatus,
  id: string,
  en: string,
  extra: Partial<Project> = {},
): Project {
  const cover = covers[slug];
  if (!cover) throw new Error(`No cover for "${slug}": add one in src/data/covers.ts`);
  return {
    slug, name, category, status,
    summary: { id, en },
    technologies: [], liveUrl: null, githubUrl: null, featured: false, cover,
    ...extra,
  };
}

/** Learning modules share one shape: a repository published on GitHub Pages. */
function media(repo: string, slug: string, name: string, id: string, en: string): Project {
  return p(slug, name, "media", "Live", id, en, {
    technologies: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    liveUrl: pages(repo),
    githubUrl: gh(repo),
  });
}

const sampleNote = {
  id: "Data pada gambar adalah contoh. Aplikasi aslinya memerlukan akun sekolah.",
  en: "The data shown is sample data. The app itself needs a school account.",
};

const sample = {
  id: "Semua nama dan angka pada gambar adalah data contoh.",
  en: "Every name and figure in the images is sample data.",
};

export const projects: Project[] = [
  // ── School systems ────────────────────────────────────────────
  p("teachmate", "TeachMate", "school", "Live",
    "Dasbor guru untuk nilai, presensi, keaktifan siswa, jurnal, dan modul ajar.",
    "A teacher dashboard for grades, attendance, participation, journals and lesson modules.",
    { featured: true, liveUrl: pages("myadminsteacher"), githubUrl: gh("myadminsteacher"),
      technologies: ["JavaScript", "Google Apps Script", "GitHub Pages"], note: sample }),
  p("examos", "ExamOS", "school", "Development",
    "Manajemen ujian sekolah: bank soal, telaah, jadwal, koreksi, rekap, dan honor.",
    "School exam management: question bank, review, scheduling, marking, recap and honorarium.",
    { featured: true, liveUrl: "https://examossmasif.vercel.app", githubUrl: gh("examossmasif"),
      technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
      note: { id: "Versi publik belum tersambung ke database. Gambar diambil dari build lokal dengan data contoh.",
              en: "The public build has no database attached. The images are from a local build with sample data." } }),
  p("codequest", "CodeQuest", "school", "Development",
    "Pendamping kelas coding: alur belajar, pengumpulan tugas, progres, dan gamifikasi.",
    "A companion for coding classes: lesson flow, submissions, progress and gamification.",
    { liveUrl: "https://codequest-smasif.vercel.app", githubUrl: gh("codequest-smasif"),
      technologies: ["React", "TypeScript", "Supabase"], note: sampleNote }),
  p("lab-booking", "Manajemen Laboratorium", "school", "Live",
    "Peminjaman laboratorium dan inventaris dengan cek jadwal bentrok dan ekspor Excel.",
    "Laboratory booking and inventory with clash checking and Excel export.",
    { liveUrl: pages("lab-booking-supabase"), githubUrl: gh("lab-booking-supabase"),
      technologies: ["JavaScript", "Supabase", "Tailwind CSS"], note: sampleNote }),
  p("ljk-scanner-snbt", "Pemindai LJK SNBT", "school", "Development",
    "Membaca lembar jawaban hasil scan tanpa marker sudut, lalu menilai dengan IRT/Rasch.",
    "Reads scanned answer sheets without corner markers and scores them with IRT/Rasch.",
    { technologies: ["Python", "OpenCV", "OCR"], note: sample }),
  p("pylab", "PyLab", "school", "Development",
    "Compiler Python di web untuk ujian praktik dengan penilaian otomatis.",
    "A web Python compiler for practical exams with automatic scoring.",
    { githubUrl: gh("coding"), technologies: ["Python", "Pyodide", "Supabase"] }),
  p("live-quiz-arena", "Live Quiz Arena", "school", "Development",
    "Kuis siaran langsung dengan panel operator dan overlay OBS.",
    "Live-stream quiz with an operator panel and OBS overlay.",
    { technologies: ["Python", "JavaScript", "OBS Studio"], note: sample }),
  p("ruang-cerita-bk", "Ruang Cerita BK", "school", "Prototype",
    "Formulir asesmen bimbingan konseling yang berjalan di jaringan lokal sekolah.",
    "A counselling assessment form that runs on the school's local network.",
    { technologies: ["PHP", "MySQL"] }),
  p("smasif-mobile", "SMASIF Mobile", "school", "Development",
    "Aplikasi web sekolah untuk ponsel berbasis Google Apps Script.",
    "A mobile-first school web app built on Google Apps Script.",
    { technologies: ["Google Apps Script", "JavaScript"], note: sample }),
  p("rts-portal", "Portal Nilai RTS", "school", "Development",
    "Portal input nilai tengah semester untuk guru.",
    "A mid-semester score entry portal for teachers.",
    { technologies: ["Google Apps Script", "Google Sheets"], note: sample }),
  p("pisa-sc-collector", "Pengumpulan PISA & SC", "school", "Development",
    "Satu pintu pengumpulan tugas asesmen ke Google Sheets.",
    "A single intake point for assessment submissions into Google Sheets.",
    { technologies: ["Google Apps Script", "Google Sheets"], note: sample }),

  // ── AI & automation ───────────────────────────────────────────
  p("kaih-smart-analytics", "KAIH Smart Analytics", "ai", "Live",
    "Dasbor analisis 7 Kebiasaan Anak Indonesia Hebat dengan saran intervensi dari Gemini AI.",
    "Analytics for seven student habits, with intervention suggestions from Gemini AI.",
    { featured: true, technologies: ["JavaScript", "Gemini AI"],
      note: { id: "Dikerjakan bersama Tim BSH. Tautan tidak ditampilkan untuk melindungi data siswa; gambar hanya berisi angka agregat.",
              en: "Built with Tim BSH. No link is shown, to protect student data; the image holds aggregate figures only." } }),
  p("starlight-agent", "Starlight Agent", "ai", "Development",
    "Agen pribadi 24 jam lewat Telegram, dengan simulasi paper trading tanpa uang sungguhan.",
    "An always-on personal agent over Telegram, with paper-trading simulation and no real money.",
    { githubUrl: gh("trading"), technologies: ["Python", "Telegram Bot API", "pytest"],
      note: { id: "Percakapan pada gambar digambar ulang sebagai ilustrasi, bukan tangkapan layar.",
              en: "The conversation shown is a redrawn illustration, not a screenshot." } }),

  // ── Web products ──────────────────────────────────────────────
  p("pianoku", "PianoKu", "product", "Development",
    "Belajar piano dengan MIDI, not jatuh, dan tangan 3D yang menunjukkan posisi jari.",
    "Learn piano with MIDI, falling notes and 3D hands that show fingering.",
    { featured: true, githubUrl: gh("piano"), technologies: ["React", "TypeScript", "Three.js"] }),
  p("serasi", "Serasi", "product", "Development",
    "Perencana pernikahan dengan satu akun untuk berdua.",
    "A wedding planner with one account shared by both partners.",
    { featured: true, liveUrl: "https://serasi-gules.vercel.app", githubUrl: gh("serasi"),
      technologies: ["React", "TypeScript", "Supabase"] }),
  p("to-help", "To Help", "product", "Prototype",
    "Purwarupa marketplace jasa lokal untuk Sidoarjo dan Surabaya.",
    "A prototype local-services marketplace for Sidoarjo and Surabaya.",
    { featured: true, liveUrl: "https://to-help.vercel.app", githubUrl: gh("to-help"),
      technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
      note: { id: "Purwarupa demonstrasi dengan data fiktif.", en: "A demonstration prototype with fictional data." } }),
  p("klambi-id", "Klámbi.id", "product", "Live",
    "Platform perawatan pakaian dan pasar daur ulang tekstil berbasis AI.",
    "An AI platform for garment care and textile recycling.",
    { liveUrl: "https://klambi-id-nine.vercel.app", githubUrl: "https://github.com/hafiswardhana-arch/Klambi.id",
      technologies: ["Next.js", "Supabase", "Leaflet"],
      note: { id: "Proyek kolaborasi; repositori milik hafiswardhana-arch.", en: "A collaboration; repository owned by hafiswardhana-arch." } }),
  p("polamatika", "Polamatika", "product", "Development",
    "Halaman promosi kursus matematika daring untuk SD dan SMP.",
    "A landing page for an online maths course for primary and junior-secondary pupils.",
    { technologies: ["HTML", "CSS", "JavaScript"] }),

  // ── Personal tools ────────────────────────────────────────────
  p("mypersonalnetworth", "Money Tracker", "personal", "Live",
    "Pencatat keuangan dan portofolio pribadi yang dipindahkan dari spreadsheet.",
    "A personal finance and portfolio tracker moved off spreadsheets.",
    { technologies: ["JavaScript", "Supabase"],
      note: { id: "Tautan tidak ditampilkan karena berisi data pribadi. Angka pada gambar hanya contoh.", en: "No link, because it holds personal data. The figures shown are only an example." } }),
  p("personal-glow-up", "Personal Glow Up", "personal", "Prototype",
    "Pelacak kebiasaan harian untuk pengembangan diri.",
    "A daily habit tracker for self-improvement.",
    { technologies: ["Google Apps Script"] }),

  // ── Learning media ────────────────────────────────────────────
  media("mpibarisanderet", "mpi-sequences-series", "Barisan & Deret",
    "Peta permainan interaktif untuk barisan aritmetika dan geometri.", "A game map for arithmetic and geometric sequences."),
  media("mpipermutasikombinasi", "mpi-permutations-combinations", "Permutasi & Kombinasi",
    "Presentasi interaktif dengan latihan di setiap langkah.", "An interactive presentation with practice at each step."),
  media("mpi-translasi3d", "mpi-translation-3d", "Translasi 3D",
    "Manipulasi translasi di ruang tiga dimensi.", "Manipulate translation in three-dimensional space."),
  media("mpi-linear-equations-and-inequalities", "mpi-linear-equations-inequalities", "Persamaan & Pertidaksamaan Linear",
    "Satu variabel, termasuk kapan tanda berbalik.", "One variable, including when the sign flips."),
  media("mpi-linear-equation-word-problems", "mpi-linear-word-problems", "Soal Cerita Persamaan Linear",
    "Mengubah kalimat menjadi persamaan.", "Turning sentences into equations."),
  media("mpi-linear-equations-relationship", "mpi-linear-relationships", "Hubungan Linear",
    "Menghubungkan tabel, grafik, dan persamaan.", "Connecting table, graph and equation."),
  media("mpi-solving-system-linear-equations", "mpi-systems-linear-equations", "SAT: Sistem Persamaan Linear",
    "Substitusi, eliminasi, dan grafik.", "Substitution, elimination and graphs."),
  media("mpi-solving-systems-of-linear-inequalities", "mpi-systems-linear-inequalities", "SAT: Sistem Pertidaksamaan Linear",
    "Membaca daerah penyelesaian pada grafik.", "Reading the feasible region off a graph."),
  media("mpi-ratios", "sat-ratios-rates-percentages", "SAT: Rasio & Persentase",
    "Rasio, laju, persentase, dan konversi satuan.", "Ratios, rates, percentages and unit conversion."),
  media("stat", "sat-center-spread-shape", "SAT: Pemusatan & Penyebaran",
    "Rata-rata, median, simpangan, dan bentuk distribusi.", "Mean, median, spread and distribution shape."),
  media("sat-stat", "sat-displays-scatterplots", "SAT: Diagram & Scatterplot",
    "Penyajian data dan diagram pencar.", "Data displays and scatterplots."),
  media("mpi-sistem-komputer", "mpi-computer-systems", "Sistem Komputer",
    "Pengantar Informatika Fase E.", "An introduction for Phase E informatics."),
  media("mpi-sistem-operasi", "mpi-operating-systems", "Sistem Operasi & IMK",
    "Jembatan antara pengguna dan mesin.", "The bridge between user and machine."),
  media("mpi-arsitektur-von-neumann", "mpi-von-neumann-architecture", "Arsitektur Von Neumann",
    "CPU, memori, bus, dan siklus instruksi.", "CPU, memory, bus and the instruction cycle."),
  media("mpi-algoritma-sort-and-search", "mpi-sorting-searching", "Pengurutan & Pencarian",
    "Melihat cara tiap algoritma memindahkan data.", "See how each algorithm moves data."),
  media("mpi-stack-queue", "mpi-stack-queue", "Stack & Queue",
    "LIFO dan FIFO yang bisa diamati.", "LIFO and FIFO made visible."),
];

/** Order of the featured cards on the home page. */
const FEATURED_ORDER = ["teachmate", "kaih-smart-analytics", "serasi", "pianoku", "to-help", "examos"];

export const featuredProjects = FEATURED_ORDER.map((s) => projects.find((x) => x.slug === s)!);

export function getProject(slug: string) {
  return projects.find((x) => x.slug === slug);
}
