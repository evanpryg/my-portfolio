import type { Lang } from "./types";

export const ui = {
  id: {
    skip: "Lewati ke konten", home: "/", other: "EN", otherLabel: "Read in English",
    nav: { work: "Proyek", about: "Tentang", journey: "Perjalanan", contact: "Kontak" },
    menuOpen: "Buka menu", menuClose: "Tutup menu", top: "Kembali ke atas",
    viewWork: "Lihat proyek", connect: "Hubungi saya", cv: "Unduh CV",
    stats: ["Proyek", "Tayang publik", "Media belajar"],
    achievements: "Prestasi & sertifikasi", proof: "Lihat bukti",
    workEyebrow: "Proyek", workTitle: "Yang sudah dan sedang saya buat.", featured: "Unggulan",
    all: "Semua proyek", allFilter: "Semua", search: "Cari proyek…", searchLabel: "Cari proyek",
    showAll: "Tampilkan semua", showLess: "Ringkas", empty: "Tidak ada proyek yang cocok.",
    aboutEyebrow: "Tentang", aboutTitle: "Guru yang membuat alatnya sendiri.",
    journeyEyebrow: "Perjalanan", journeyTitle: "Dari ruang kelas.",
    skills: "Teknologi yang dipakai", experiments: "Ide & eksperimen",
    contactEyebrow: "Kontak", contactTitle: "Mari membuat sesuatu yang bermanfaat.",
    contactLead: "Terbuka untuk kolaborasi di bidang teknologi pendidikan, sistem sekolah, dan produk digital.",
    whatsapp: "Chat WhatsApp", email: "Kirim email",
    back: "Semua proyek", visit: "Buka situs", source: "Kode sumber", tech: "Teknologi",
    locked: "Perlu masuk", notPublic: "Belum dipublikasikan",
    status: { Live: "Tayang", Prototype: "Purwarupa", Development: "Dikembangkan" },
  },
  en: {
    skip: "Skip to content", home: "/en", other: "ID", otherLabel: "Baca dalam Bahasa Indonesia",
    nav: { work: "Projects", about: "About", journey: "Journey", contact: "Contact" },
    menuOpen: "Open menu", menuClose: "Close menu", top: "Back to top",
    viewWork: "View my work", connect: "Let’s connect", cv: "Download CV",
    stats: ["Projects", "Publicly live", "Learning modules"],
    achievements: "Awards & certification", proof: "View proof",
    workEyebrow: "Projects", workTitle: "What I have built and am building.", featured: "Featured",
    all: "All projects", allFilter: "All", search: "Search projects…", searchLabel: "Search projects",
    showAll: "Show all", showLess: "Show less", empty: "No projects match.",
    aboutEyebrow: "About", aboutTitle: "A teacher who builds the tools.",
    journeyEyebrow: "Journey", journeyTitle: "Starting from the classroom.",
    skills: "Technology used", experiments: "Ideas & experiments",
    contactEyebrow: "Contact", contactTitle: "Let’s build something useful.",
    contactLead: "Open to collaboration on education technology, school systems and digital products.",
    whatsapp: "Chat on WhatsApp", email: "Send an email",
    back: "All projects", visit: "Visit site", source: "Source code", tech: "Technology",
    locked: "Sign-in required", notPublic: "Not published",
    status: { Live: "Live", Prototype: "Prototype", Development: "In development" },
  },
} as const;

export const projectPath = (lang: Lang, slug: string) =>
  `${lang === "en" ? "/en" : ""}/projects/${slug}`;
