import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ui } from "@/data/i18n";
import { profile, seo } from "@/data/profile";
import type { Lang } from "@/data/types";
import { BackToTop } from "./BackToTop";
import { Footer } from "./Footer";
import { Nav } from "./Nav";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", variable: "--font-jakarta" });

export const ogImage = { url: "/assets/og.png", width: 1200, height: 630, alt: profile.name };

export function siteMetadata(lang: Lang): Metadata {
  return {
    metadataBase: new URL(seo.url),
    title: { default: seo.title[lang], template: `%s · ${profile.shortName}` },
    description: seo.description[lang],
    authors: [{ name: profile.name, url: profile.github }],
    openGraph: {
      type: "profile",
      locale: lang === "id" ? "id_ID" : "en_US",
      url: lang === "id" ? "/" : "/en",
      siteName: profile.shortName,
      title: seo.title[lang],
      description: seo.description[lang],
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", images: [ogImage.url] },
    alternates: { languages: { id: "/", en: "/en" } },
    icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] },
  };
}

export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={jakarta.variable}>
      <head>
        {/* Keep animated copy visible when JavaScript is off. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-base">
          {ui[lang].skip}
        </a>
        <Nav lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <BackToTop label={ui[lang].top} />
      </body>
    </html>
  );
}
