/** Narrative content in both languages. Claim only what you can back up. */

export const about = {
  id: {
    lead: "Saya mengajar matematika, dan membuat perangkat lunak yang dibutuhkan kelas saya.",
    paragraphs: [
      "Latar belakang saya pendidikan matematika. Mengajar berarti mencari cara penyajian yang membuat hal abstrak menjadi jelas, dan membuat perangkat lunak adalah pekerjaan yang sama dengan medium berbeda.",
      "Teknologi saya pelajari dari masalah nyata: mengoreksi lembar jawaban, merekap nilai dan presensi, serta menata jadwal ujian.",
    ],
  },
  en: {
    lead: "I teach mathematics, and I build the software my classroom needs.",
    paragraphs: [
      "My training is in mathematics education. Teaching means finding the representation that makes something abstract click, and building software is the same job in a different medium.",
      "I learned the technology from real problems: marking answer sheets, reconciling grades and attendance, and organising exam schedules.",
    ],
  },
} as const;

export const experiments = [
  { title: { id: "Agen yang mencatat hasil", en: "An agent that keeps score" },
    detail: { id: "Setiap klaim dari chat dicatat dan disimulasikan, bukan langsung diikuti.", en: "Every claim from chat is logged and simulated, not acted on." } },
  { title: { id: "AI sebagai langkah terakhir", en: "AI as the last step" },
    detail: { id: "Analisis data menemukan celahnya dulu, baru AI menyarankan tindakan.", en: "Analysis finds the gap first, then AI proposes the action." } },
  { title: { id: "Koreksi kertas yang tidak sempurna", en: "Marking imperfect paper" },
    detail: { id: "Menguji apakah pemindai LJK tetap akurat pada desain lembar yang belum pernah dilihat.", en: "Testing whether the OMR scanner holds up on sheet layouts it has not seen." } },
  { title: { id: "Media belajar tanpa LMS", en: "Learning media without an LMS" },
    detail: { id: "Guru cukup membagikan tautan, tanpa akun dan tanpa instalasi.", en: "A teacher shares a link: no account, no installation." } },
] as const;
