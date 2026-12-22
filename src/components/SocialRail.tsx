import { compactSocials } from "@/data/socials";
import { cn } from "@/lib/utils";

/** Small row of icon-only social links, used in the Hero and Footer. */
export function SocialRail({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {compactSocials.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${s.label} — ${s.handle}`}
            title={`${s.label} · ${s.handle}`}
            className="group grid size-11 place-items-center rounded-lg border border-line bg-surface/60 text-secondary backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface hover:text-accent"
          >
            <s.icon size={15} />
          </a>
        </li>
      ))}
    </ul>
  );
}
