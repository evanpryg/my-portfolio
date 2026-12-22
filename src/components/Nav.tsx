"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ui } from "@/data/i18n";
import type { Lang } from "@/data/types";
import { cn } from "@/lib/utils";

export function Nav({ lang, otherHref }: { lang: Lang; otherHref: string }) {
  const t = ui[lang];
  const base = lang === "en" ? "/en" : "";
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 16);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const links = (["about", "work", "index", "how", "contact"] as const).map((k) => ({
    href: `${base}#${k === "index" ? "index" : k}`,
    label: t.nav[k],
  }));

  return (
    <header className={cn("sticky top-0 z-50 bg-bg transition-shadow", solid && "shadow-[0_1px_0_rgba(17,17,17,0.08)]")}>
      <nav aria-label="Primary" className="edge grid h-16 grid-cols-[auto_1fr_auto] items-center gap-4">
        <Link href={base || "/"} className="display text-[1.35rem] leading-none" aria-label={t.home === "/" ? "Beranda" : "Home"}>
          EP
        </Link>

        <ul className="hidden justify-center gap-7 text-[length:var(--step-small)] font-medium md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-accent">{l.label}</a>
            </li>
          ))}
        </ul>
        <span className="md:hidden" />

        <div className="flex items-center justify-end gap-2">
          <Link
            href={otherHref}
            lang={lang === "id" ? "en" : "id"}
            aria-label={t.otherLabel}
            className="grid h-11 min-w-11 place-items-center rounded-full bg-surface px-3 text-[length:var(--step-small)] font-semibold transition-colors hover:bg-surface-2"
          >
            {t.other}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? t.menuClose : t.menuOpen}
            className="grid size-11 place-items-center rounded-full bg-surface md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="edge bg-bg pb-4 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center text-[length:var(--step-lead)] font-semibold">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
