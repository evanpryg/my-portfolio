import type { Cover, CoverLayout, Shot } from "./types";

/**
 * PROJECT COVERS. A cover is drawn live by `components/Cover.tsx`: a flat
 * field, a two-line invitation and the app's own screen in a device.
 *
 * To add one: put the screenshot in public/assets/projects/screens/ and add an
 * entry under the project's slug. Keep each title line under about 15
 * characters (11 for `phone` and `tablet`, where the device sits beside it).
 *
 * Every screen here was captured with sample data. Never use a real one.
 */
const s = (name: string, w = 1600, h = 1000): Shot => ({ src: `/assets/projects/screens/${name}.webp`, w, h });
const phone = (name: string, h = 1688) => s(name, 780, h);

const WHITE = "#ffffff";
const INK = "#111111";

function c(
  layout: CoverLayout, bg: string, ink: string,
  id: [string, string], en: [string, string],
  shots: Shot[], dark = false,
): Cover {
  return { layout, bg, ink, title: { id, en }, shots, dark };
}

export const covers: Record<string, Cover> = {
  // ── School systems
  teachmate: c("window", "#1f4bd8", WHITE, ["Kelola kelas", "dari satu layar"], ["Run your class", "from one screen"], [s("teachmate")]),
  examos: c("laptop", "#b9ecc9", INK, ["Susun jadwal", "ujiannya"], ["Schedule", "the exams"], [s("examos"), s("examos-monitoring")]),
  codequest: c("tilt", "#5b2be0", WHITE, ["Naik level", "sambil coding"], ["Level up", "as you code"], [s("codequest")]),
  "lab-booking": c("stack", "#0d6e5c", WHITE, ["Pesan lab", "tanpa bentrok"], ["Book the lab", "without clashes"], [s("lab-calendar"), s("lab-dashboard")]),
  "ljk-scanner-snbt": c("paper", "#ffc531", INK, ["Pindai lembar,", "baca skornya"], ["Scan the sheet,", "read the score"], [s("ljk", 1400, 1560)]),
  pylab: c("window-left", "#1ea85a", INK, ["Tulis Python,", "lalu jalankan"], ["Write Python,", "then run it"], [s("pylab")], true),
  "live-quiz-arena": c("phones", "#2a0f5e", WHITE, ["Jawab lewat", "komentar"], ["Answer in", "the comments"], [phone("quiz-question", 1387), phone("quiz-podium", 1387), phone("quiz-answer", 1387)], true),
  "ruang-cerita-bk": c("phone", "#ffcdbd", INK, ["Ceritakan", "di sini"], ["Tell us", "your story"], [phone("bk")]),
  "smasif-mobile": c("phones", "#15803d", WHITE, ["Buka sekolah", "dari ponsel"], ["Open school", "on your phone"], [phone("smasif-point"), phone("smasif-home"), phone("smasif-laptop")]),
  "rts-portal": c("window", "#cfe3ff", INK, ["Isi nilai, cek", "yang kosong"], ["Enter scores,", "spot the gaps"], [s("rts")]),
  "pisa-sc-collector": c("tilt", "#ff6a4d", INK, ["Kumpulkan", "di satu pintu"], ["Hand it in", "at one door"], [s("pisa")]),

  // ── AI & automation
  "kaih-smart-analytics": c("laptop", "#0b2545", WHITE, ["Pantau tujuh", "kebiasaan"], ["Follow seven", "habits"], [s("kaih", 1440, 900)], true),
  "starlight-agent": c("phone", "#2aa5e0", "#04202f", ["Tanya", "agennya"], ["Ask", "the agent"], [phone("starlight")], true),

  // ── Web products
  pianoku: c("low", "#ffb703", INK, ["Mainkan not", "pertamamu"], ["Play your", "first notes"], [s("pianoku")], true),
  serasi: c("duo", "#ffc4d6", INK, ["Rencanakan", "berdua"], ["Plan it", "together"], [s("serasi", 1440, 900), phone("serasi-phone")]),
  "to-help": c("duo", "#1557d6", WHITE, ["Cari bantuan", "terdekat"], ["Find help", "close by"], [s("to-help"), phone("to-help-phone")]),
  "klambi-id": c("tablet", "#d9e6bd", INK, ["Rawat, jual,", "daur ulang"], ["Care, sell,", "recycle"], [s("klambi", 860, 900), s("klambi-impact", 860, 900)]),
  polamatika: c("window", "#ffd02e", "#0b2a8f", ["Ikuti kelas", "matematika"], ["Join the", "maths class"], [s("polamatika")], true),

  // ── Personal tools
  mypersonalnetworth: c("phone", "#0f3d2a", WHITE, ["Catat tiap", "rupiah"], ["Track every", "rupiah"], [phone("money-tracker")], true),
  "personal-glow-up": c("phones", "#e8b84a", INK, ["Jaga rutinitas", "harianmu"], ["Keep up", "your routine"], [phone("glow-up"), phone("glow-up-routine")], true),

  // ── Learning media
  "mpi-sequences-series": c("tilt", "#bfe9ff", INK, ["Jelajahi", "Pulau Pola"], ["Explore", "Pattern Island"], [s("sequences", 1070, 668)]),
  "mpi-permutations-combinations": c("laptop", "#0f766e", WHITE, ["Hitung semua", "kemungkinan"], ["Count every", "possibility"], [s("permutations", 1392, 790)]),
  "mpi-translation-3d": c("tablet", "#1742c9", WHITE, ["Geser", "objeknya"], ["Move", "the object"], [s("translation-3d", 1000, 1382)], true),
  "mpi-linear-equations-inequalities": c("window", "#ffd564", INK, ["Gambar di", "garis bilangan"], ["Draw it on", "a number line"], [s("linear-inequalities", 1600, 786)]),
  "mpi-linear-word-problems": c("tilt", "#ff8a5c", INK, ["Ubah cerita", "jadi persamaan"], ["Turn stories", "into equations"], [s("word-problems", 1600, 1330)]),
  "mpi-linear-relationships": c("window", "#ccd6ff", INK, ["Hubungkan", "tabel dan grafik"], ["Connect table", "and graph"], [s("linear-relationships", 1600, 938)]),
  "mpi-systems-linear-equations": c("laptop", "#14532d", WHITE, ["Eliminasi,", "lalu substitusi"], ["Eliminate,", "then substitute"], [s("systems-equations", 1600, 933)]),
  "mpi-systems-linear-inequalities": c("window-left", "#c9f06b", INK, ["Uji titiknya", "di grafik"], ["Test the point", "on the graph"], [s("systems-inequalities", 1600, 933)], true),
  "sat-ratios-rates-percentages": c("tilt", "#c7362b", WHITE, ["Hitung diskon", "dan pajaknya"], ["Work out", "the final price"], [s("ratios", 1600, 830)]),
  "sat-center-spread-shape": c("low", "#bfe3dc", INK, ["Baca bentuk", "datanya"], ["Read the shape", "of the data"], [s("spread-shape", 1600, 935)]),
  "sat-displays-scatterplots": c("laptop", "#0b7a97", WHITE, ["Lihat arah", "titik-titiknya"], ["See where", "the dots lead"], [s("scatterplots")]),
  "mpi-computer-systems": c("window", "#a7f0cd", INK, ["Bongkar isi", "komputer"], ["Open up", "the computer"], [s("computer-systems", 1600, 696)], true),
  "mpi-operating-systems": c("tilt", "#ffb4a2", INK, ["Bandingkan", "GUI dan CLI"], ["Compare", "GUI and CLI"], [s("operating-systems", 1200, 690)], true),
  "mpi-von-neumann-architecture": c("window", "#e9b949", INK, ["Ikuti langkah", "sebuah CPU"], ["Step through", "a CPU"], [s("von-neumann", 1600, 961)]),
  "mpi-sorting-searching": c("low", "#23308f", WHITE, ["Urutkan, lalu", "amati geraknya"], ["Sort the bars,", "watch them move"], [s("sorting", 1600, 674)], true),
  "mpi-stack-queue": c("window-left", "#ff7a1a", INK, ["Tumpuk satu,", "ambil teratas"], ["Push one,", "pop the top"], [s("stack-queue", 1600, 815)], true),
};
