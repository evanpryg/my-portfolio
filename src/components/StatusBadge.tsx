import { ui } from "@/data/i18n";
import type { Lang, ProjectStatus } from "@/data/types";
import { cn } from "@/lib/utils";

const STYLES: Record<ProjectStatus, string> = {
  Live: "border-emerald-400/30 bg-emerald-950/90 text-emerald-300",
  Development: "border-amber-400/30 bg-amber-950/90 text-amber-300",
  Prototype: "border-violet-400/30 bg-violet-950/90 text-violet-300",
};

export function StatusBadge({ status, lang, className }: { status: ProjectStatus; lang: Lang; className?: string }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center rounded-full border px-2.5 py-1 text-xs font-semibold", STYLES[status], className)}>
      {ui[lang].status[status]}
    </span>
  );
}
