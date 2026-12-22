import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Cover as CoverData, CoverLayout, Lang, Project, Shot } from "@/data/types";
import { cn } from "@/lib/utils";

/** How wide the title may run, in % of the cover, before it meets the device. */
const TITLE_ROOM: Record<CoverLayout, number> = {
  window: 88, "window-left": 88, tilt: 88, low: 76, stack: 88,
  laptop: 88, duo: 88, phones: 88, paper: 88,
  phone: 46, tablet: 48,
};

/** At this weight and tracking Bricolage averages about 0.43em per character. */
function titleSize({ layout, title }: CoverData, lang: Lang) {
  const longest = Math.max(...title[lang].map((l) => l.length));
  return Math.min(layout === "phone" || layout === "tablet" ? 12.5 : 14.5, TITLE_ROOM[layout] / (longest * 0.45)).toFixed(2);
}

type DeviceProps = { shot: Shot; sizes: string; priority?: boolean; className?: string; dark?: boolean };

function Screen({ shot, sizes, priority }: DeviceProps) {
  return <Image src={shot.src} alt="" width={shot.w} height={shot.h} sizes={sizes} priority={priority} className="block h-auto w-full" />;
}

function Browser(p: DeviceProps) {
  return (
    <span className={cn("device device-window", p.dark && "is-dark", p.className)}>
      <span className="device-bar"><i /><i /><i /></span>
      <Screen {...p} />
    </span>
  );
}

function Handset(p: DeviceProps) {
  return <span className={cn("device device-phone", p.className)}><span><Screen {...p} /></span></span>;
}

function Art({ cover, sizes, priority }: { cover: CoverData; sizes: string; priority?: boolean }) {
  const { shots, dark } = cover;
  const common = { sizes, priority, dark };
  switch (cover.layout) {
    case "phone":
      return <Handset shot={shots[0]!} {...common} />;
    case "phones":
      return shots.map((shot, i) => <Handset key={shot.src} shot={shot} className={`p-${i + 1}`} {...common} />);
    case "duo":
      return <><Browser shot={shots[0]!} {...common} /><Handset shot={shots[1]!} {...common} /></>;
    case "stack":
      return <><Browser shot={shots[1]!} className="behind" {...common} /><Browser shot={shots[0]!} {...common} /></>;
    case "laptop":
      return (
        <span className="device device-laptop">
          <span className="lid"><Screen shot={shots[0]!} {...common} /></span>
          <span className="base" />
        </span>
      );
    case "tablet":
    case "paper":
      return <span className={`device device-${cover.layout}`}><Screen shot={shots[0]!} {...common} /></span>;
    default:
      return <Browser shot={shots[0]!} {...common} />;
  }
}

/**
 * A project's cover: a flat field, a two-line invitation and the app on a
 * device. Drawn in container units, so one component serves every size.
 */
export function Cover({
  project, lang, sizes, priority, action, className, style,
}: {
  project: Project;
  lang: Lang;
  sizes: string;
  priority?: boolean;
  /** Label the arrow opens into on hover. Omit where the cover is not a link. */
  action?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const { cover } = project;
  return (
    <span
      aria-hidden
      data-reveal="cover"
      data-layout={cover.layout}
      className={cn("cover", cover.dark && "has-dark-app", className)}
      style={{ "--bg": cover.bg, "--ink": cover.ink, "--fs": `${titleSize(cover, lang)}cqw`, ...style } as React.CSSProperties}
    >
      <span className="cover-field" />
      <span className="cover-title display">
        {cover.title[lang].map((line, i) => (
          <span key={line} className="mask"><span style={{ "--i": i } as React.CSSProperties}>{line}</span></span>
        ))}
      </span>
      <span className="cover-art">
        <span className="cover-lift"><Art cover={cover} sizes={sizes} priority={priority} /></span>
      </span>
      {action && (
        <span className="cover-go">
          <span>{action}</span>
          <ArrowUpRight strokeWidth={2.25} />
        </span>
      )}
    </span>
  );
}
