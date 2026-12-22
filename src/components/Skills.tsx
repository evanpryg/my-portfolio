import { skillGroups } from "@/data/skills";
import { Reveal } from "./Reveal";

export function Skills() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {skillGroups.map((g, i) => (
        <Reveal key={g.name} delay={Math.min(i, 5) * 0.05} className="h-full">
          <div className="flex h-full flex-col rounded-2xl border border-line bg-surface/40 p-6 transition-colors hover:border-accent/30 hover:bg-surface/70">
            <h3 className="text-[15px] font-semibold tracking-[-0.01em]">{g.name}</h3>
            <p className="mt-1.5 text-[12.5px] text-secondary">{g.blurb}</p>
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {g.items.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-line bg-base px-2.5 py-1 text-[11.5px] font-medium text-secondary transition-colors hover:border-accent/40 hover:text-primary"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
