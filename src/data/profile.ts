/**
 * Single source of truth for personal / contact data.
 *
 * VERIFICATION NOTES
 * ------------------
 * - `github` is verified: https://github.com/evanpryg (29 public repositories).
 * - `linkedin`, `instagram`, `tiktok`, `youtube` and `whatsapp` were supplied
 *   directly by Evan for public use.
 * - `email` was taken from the signed-in Google account shown in the browser
 *   screenshot shared during the build. CONFIRM before deploying publicly.
 */

/** Digits only, international format, no "+" — used to build the wa.me link. */
const WHATSAPP_E164 = "6285806127246";

export const profile = {
  name: "Moh. Evan Prayoga, S.Pd.",
  shortName: "Evan Prayoga",
  displayName: "MOH. EVAN PRAYOGA",
  roles: {
    id: ["Guru Matematika", "Pengembang EdTech"],
    en: ["Mathematics Teacher", "EdTech Developer"],
  },
  headline: {
    id: "Mengubah ide menjadi pengalaman digital yang berarti.",
    en: "Turning Ideas Into Digital Experiences That Matter.",
  },
  intro: {
    id: "Saya mengajar matematika dan membuat perangkat lunak untuk kebutuhan kelas: sistem ujian, media belajar interaktif, dan alat bantu guru.",
    en: "I teach mathematics and build software for classroom needs: exam systems, interactive learning media and teacher tooling.",
  },
  location: "Sidoarjo, East Java, Indonesia",
  education: {
    id: "S1 Pendidikan Matematika (S.Pd.)",
    en: "Bachelor's Degree in Mathematics Education (S.Pd.)",
  },

  // Contact — see verification notes above.
  email: "pevan9111@gmail.com",
  github: "https://github.com/evanpryg",
  githubHandle: "evanpryg",
  linkedin: "https://www.linkedin.com/in/evanprayoga/",
  linkedinHandle: "in/evanprayoga",
  instagram: "https://instagram.com/evan_pryg",
  instagramHandle: "@evan_pryg",
  tiktok: "https://www.tiktok.com/@arshaaq13",
  tiktokHandle: "@arshaaq13",
  youtube: "https://www.youtube.com/@moh.evanprayoga4772",
  youtubeHandle: "@moh.evanprayoga4772",
  whatsapp: `https://wa.me/${WHATSAPP_E164}`,
  whatsappDisplay: "0858-0612-7246",
  website: "", // leave empty to hide the link

  /** Put the file at public/assets/cv.pdf, then set "/assets/cv.pdf". */
  cv: "",

  /** Cut-out portrait rendered in the Hero. */
  portrait: "/assets/portrait-v2.png",
} as const;

export const seo = {
  url: "https://evnpryg13.vercel.app",
  title: {
    id: "Moh. Evan Prayoga — Guru Matematika & Pengembang EdTech",
    en: "Moh. Evan Prayoga — Mathematics Teacher & EdTech Developer",
  },
  description: {
    id: "Portofolio Moh. Evan Prayoga, S.Pd., guru matematika dari Sidoarjo yang membuat sistem sekolah dan media belajar interaktif.",
    en: "Portfolio of Moh. Evan Prayoga, S.Pd., a mathematics teacher from Sidoarjo building school systems and interactive learning media.",
  },
} as const;
