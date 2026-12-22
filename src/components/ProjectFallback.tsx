import { Lock, Terminal } from "lucide-react";
import type { Project } from "@/data/types";
import { cn } from "@/lib/utils";

/** Monogram from the project name: "ExamOS" → "EX", "To Help" → "TH". */
function monogram(name: string) {
  const words = name
    .replace(/[^A-Za-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 1) return words[0]!.slice(0, 2).toUpperCase();
  return (words[0]![0]! + words[1]![0]!).toUpperCase();
}

/**
 * Shown instead of a screenshot when a project has no usable public preview —
 * either it is not deployed, or its deployment opens on a sign-in screen.
 * Deliberately graphic rather than photographic, so it is never mistaken for
 * a screenshot of the product.
 */
export function ProjectFallback({
  project: p,
  size = "card",
}: {
  project: Project;
  size?: "card" | "wide";
}) {
  const locked = Boolean(p.liveUrl);
  const Icon = locked ? Lock : Terminal;

  return (
    <div className="relative grid h-full place-items-center overflow-hidden">
      <div aria-hidden className="absolute inset-0 grid-veil opacity-80" />
      <div
        aria-hidden
        className="absolute -right-[18%] -top-[30%] size-[22rem] rounded-full bg-[radial-gradient(circle,rgba(124,158,255,0.16),transparent_65%)] blur-2xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-[34%] -left-[14%] size-[18rem] rounded-full bg-[radial-gradient(circle,rgba(79,111,212,0.14),transparent_68%)] blur-2xl"
      />

      <div className="relative flex flex-col items-center px-6 text-center">
        <span
          className={cn(
            "font-extrabold leading-none tracking-[-0.06em] text-transparent",
            "bg-gradient-to-br from-primary/35 via-accent/25 to-transparent bg-clip-text",
            size === "wide" ? "text-[5.5rem]" : "text-[4rem]",
          )}
        >
          {monogram(p.name)}
        </span>

        <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-base/70 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-secondary/80 backdrop-blur">
          <Icon size={10} />
          {locked ? "Preview behind sign-in" : "Not publicly deployed"}
        </span>

        <ul className="mt-3 flex max-w-[16rem] flex-wrap justify-center gap-1">
          {p.technologies.slice(0, 3).map((t) => (
            <li
              key={t}
              className="rounded border border-line/70 px-1.5 py-0.5 text-[9.5px] font-medium text-secondary/70"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
