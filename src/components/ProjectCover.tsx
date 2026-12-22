import Image from "next/image";
import { Lock, Terminal } from "lucide-react";
import { ui } from "@/data/i18n";
import type { Lang, Project } from "@/data/types";

/** Screenshot when there is a safe one, otherwise a plain labelled tile. */
export function ProjectCover({ project: p, lang, sizes, priority }: {
  project: Project; lang: Lang; sizes: string; priority?: boolean;
}) {
  if (p.images[0]) {
    return (
      <Image
        src={p.images[0]}
        alt={p.name}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
      />
    );
  }
  const Icon = p.liveUrl ? Lock : Terminal;
  return (
    <div className="relative grid h-full place-items-center">
      <div aria-hidden className="absolute inset-0 grid-veil" />
      <span className="relative inline-flex items-center gap-2 rounded-full border border-line bg-base px-3 py-1.5 text-xs font-medium text-secondary">
        <Icon size={13} />
        {p.liveUrl ? ui[lang].locked : ui[lang].notPublic}
      </span>
    </div>
  );
}
