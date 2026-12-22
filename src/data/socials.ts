import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TiktokIcon,
  WhatsappIcon,
  YoutubeIcon,
} from "@/components/icons";
import { profile } from "./profile";

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  icon: typeof GithubIcon;
  /** Shown in the compact rails (hero, footer). */
  compact: boolean;
}

/**
 * Every link here was supplied by Evan for public use, except GitHub which is
 * independently verified. An entry with an empty URL is filtered out, so
 * clearing a field in `profile.ts` removes it everywhere.
 */
export const socials: SocialLink[] = (
  [
    {
      label: "WhatsApp",
      handle: profile.whatsappDisplay,
      href: profile.whatsapp,
      icon: WhatsappIcon,
      compact: true,
    },
    {
      label: "LinkedIn",
      handle: profile.linkedinHandle,
      href: profile.linkedin,
      icon: LinkedinIcon,
      compact: true,
    },
    {
      label: "GitHub",
      handle: `@${profile.githubHandle}`,
      href: profile.github,
      icon: GithubIcon,
      compact: true,
    },
    {
      label: "Instagram",
      handle: profile.instagramHandle,
      href: profile.instagram,
      icon: InstagramIcon,
      compact: true,
    },
    {
      label: "YouTube",
      handle: profile.youtubeHandle,
      href: profile.youtube,
      icon: YoutubeIcon,
      compact: true,
    },
    {
      label: "TikTok",
      handle: profile.tiktokHandle,
      href: profile.tiktok,
      icon: TiktokIcon,
      compact: true,
    },
  ] as SocialLink[]
).filter((s) => Boolean(s.href));

export const compactSocials = socials.filter((s) => s.compact);
