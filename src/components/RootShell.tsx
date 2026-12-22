import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { ui } from "@/data/i18n";
import { profile, seo } from "@/data/profile";
import type { Lang, Project } from "@/data/types";
import { MotionLayer } from "./MotionLayer";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage",
  axes: ["opsz", "wdth"],
});

export const ogImage = { url: "/assets/og.png", width: 1200, height: 630, alt: profile.name };

/** A project's own screen when it is wide enough to share, else the site image. */
export function shareImage(p: Project) {
  const s = p.cover.shots[0]!;
  return s.w > s.h ? { url: s.src, width: s.w, height: s.h, alt: p.name } : ogImage;
}

export function siteMetadata(lang: Lang): Metadata {
  return {
    metadataBase: new URL(seo.url),
    title: { default: seo.title[lang], template: `%s · ${profile.shortName}` },
    description: seo.description[lang],
    authors: [{ name: profile.name, url: profile.github }],
    openGraph: {
      type: "profile", locale: lang === "id" ? "id_ID" : "en_US",
      url: lang === "id" ? "/" : "/en", siteName: profile.shortName,
      title: seo.title[lang], description: seo.description[lang], images: [ogImage],
    },
    twitter: { card: "summary_large_image", images: [ogImage.url] },
    alternates: { languages: { id: "/", en: "/en" } },
    icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] },
  };
}

export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={bricolage.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(d){d.classList.add('js');setTimeout(function(){if(!d.dataset.motion)d.classList.remove('js')},5000)})(document.documentElement)`,
          }}
        />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-bg">
          {ui[lang].skip}
        </a>
        {children}
        <MotionLayer />
      </body>
    </html>
  );
}
