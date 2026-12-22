"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ui } from "@/data/i18n";
import { profile } from "@/data/profile";
import type { Lang } from "@/data/types";
import { cn } from "@/lib/utils";

export function Nav({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  // Same page in the other language.
  const otherPath = lang === "id" ? (path === "/" ? "/en" : `/en${path}`) : path.replace(/^\/en/, "") || "/";
  const base = t.home === "/" ? "/" : `${t.home}`;
  const links = (Object.keys(t.nav) as (keyof typeof t.nav)[]).map((k) => ({ href: `${base}#${k}`, label: t.nav[k] }));

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 border-b transition-colors", scrolled || open ? "border-line bg-base/90 backdrop-blur-xl" : "border-transparent")}>
      <nav aria-label="Primary" className="shell flex h-16 items-center justify-between gap-4 sm:h-20">
        <Link href={t.home} className="flex min-h-11 items-center gap-2.5 text-sm font-semibold">
          <span className="grid size-9 place-items-center rounded-lg border border-line bg-surface text-xs font-bold text-accent">EP</span>
          <span className="hidden sm:inline">{profile.shortName}</span>
        </Link>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="flex min-h-11 items-center rounded-full px-4 text-sm font-medium text-secondary hover:text-primary">{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Link href={otherPath} aria-label={t.otherLabel} className="grid size-11 place-items-center rounded-lg border border-line bg-surface text-xs font-bold">
            {t.other}
          </Link>
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? t.menuClose : t.menuOpen} className="grid size-11 place-items-center rounded-lg border border-line bg-surface md:hidden">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="shell border-t border-line py-3 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center text-base font-medium text-secondary">{l.label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
