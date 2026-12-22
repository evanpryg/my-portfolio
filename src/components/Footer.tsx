import { profile } from "@/data/profile";
import type { Lang } from "@/data/types";
import { SocialRail } from "./SocialRail";

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-center">
        <div>
          <p className="text-[13.5px] font-semibold tracking-[-0.01em]">{profile.name}</p>
          <p className="mt-1 text-[12.5px] text-secondary">{profile.roles[lang].join(" · ")}</p>
        </div>
        <div className="flex flex-col items-start gap-4 sm:items-end">
          <SocialRail />
          <p className="text-[12px] text-secondary">
            © {new Date().getFullYear()} {profile.shortName}
          </p>
        </div>
      </div>
    </footer>
  );
}
