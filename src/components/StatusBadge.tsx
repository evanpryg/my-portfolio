import { cn } from "@/lib/utils";
import type { ProjectStatus } from "@/data/types";

const STYLES: Record<ProjectStatus, string> = {
  Live: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
  Development: "border-amber-400/25 bg-amber-400/10 text-amber-300",
  Prototype: "border-violet-400/25 bg-violet-400/10 text-violet-300",
  Archived: "border-line bg-surface text-secondary",
};

export function StatusBadge({
  status,
  className,
}: {
  status: ProjectStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em]",
        STYLES[status],
        className,
      )}
    >
      {status === "Live" && (
        <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_currentColor]" />
      )}
      {status}
    </span>
  );
}
