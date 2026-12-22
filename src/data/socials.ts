import { profile } from "./profile";

/** Labels and links only — this direction sets them as text, not icons. */
export const socials: { label: string; handle: string; href: string }[] = [
  { label: "WhatsApp", handle: profile.whatsappDisplay, href: profile.whatsapp },
  { label: "LinkedIn", handle: profile.linkedinHandle, href: profile.linkedin },
  { label: "GitHub", handle: `@${profile.githubHandle}`, href: profile.github },
  { label: "Instagram", handle: profile.instagramHandle, href: profile.instagram },
  { label: "YouTube", handle: profile.youtubeHandle, href: profile.youtube },
  { label: "TikTok", handle: profile.tiktokHandle, href: profile.tiktok },
].filter((s) => Boolean(s.href));
