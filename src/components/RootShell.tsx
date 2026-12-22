import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import { ui } from "@/data/i18n";
import { profile, seo } from "@/data/profile";
import type { Lang } from "@/data/types";

const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-newsreader",
  style: ["normal", "italic"],
});

export const ogImage = { url: "/assets/og.png", width: 1200, height: 630, alt: profile.name };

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
    <html lang={lang} className={newsreader.variable}>
      <head>
        {/* Arm the entrances before the first paint; the observer runs after.
            With no script the class is never added and everything is visible. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js');addEventListener('DOMContentLoaded',function(){var e=document.querySelectorAll('[data-reveal]');if(!window.IntersectionObserver||matchMedia('(prefers-reduced-motion: reduce)').matches){e.forEach(function(n){n.setAttribute('data-reveal','in')});return}var o=new IntersectionObserver(function(x){x.forEach(function(n){if(n.isIntersecting){n.target.setAttribute('data-reveal','in');o.unobserve(n.target)}})},{rootMargin:'0px 0px -6% 0px'});e.forEach(function(n){o.observe(n)})});`,
          }}
        />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-bg">
          {ui[lang].skip}
        </a>
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
