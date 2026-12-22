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
  roles: ["Educator", "Digital Innovator", "AI Enthusiast"],
  headline: "Turning Ideas Into Digital Experiences That Matter.",
  intro:
    "Mathematics teacher by training, builder by instinct. I design and ship software that solves problems I meet in the classroom — exam systems, interactive learning media, teacher tooling, and AI-assisted workflows.",
  location: "Sidoarjo, East Java, Indonesia",
  education: "Bachelor's Degree in Mathematics Education (S.Pd.)",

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
  website: "", // unverified — leave empty to hide the link

  /** Cut-out portrait rendered in the Hero. */
  portrait: "/assets/portrait.png",
} as const;

export const seo = {
  title: "Moh. Evan Prayoga — Educator, Digital Innovator & AI Enthusiast",
  description:
    "Portfolio of Moh. Evan Prayoga, S.Pd. — mathematics educator from Sidoarjo building EdTech platforms, interactive learning media, and AI-assisted tooling for schools.",
  url: "https://evanprayoga.vercel.app",
  siteName: "Moh. Evan Prayoga",
} as const;
