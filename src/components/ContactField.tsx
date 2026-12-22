"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ui } from "@/data/i18n";
import { profile } from "@/data/profile";
import type { Lang } from "@/data/types";

/**
 * "One field, nothing else". There is no backend: the field composes a
 * mailto, so it works from a static page and nothing is sent to this site.
 */
export function ContactField({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const [msg, setMsg] = useState("");
  const href = `mailto:${profile.email}?subject=${encodeURIComponent(t.contactSubject)}&body=${encodeURIComponent(msg)}`;

  return (
    <section id="contact" className="edge scroll-mt-6 pt-32 pb-28 sm:pt-48 sm:pb-40">
      <div className="grid gap-12 sm:grid-cols-12 sm:gap-6">
        <div data-reveal className="sm:col-span-6">
          <h2 className="max-w-[20ch] text-[length:var(--step-lead)] leading-[1.25]">
            <span className="text-muted">{t.contactPrompt1} </span>
            <span>{t.contactPrompt2}</span>
          </h2>

          <form
            className="mt-7 max-w-[520px]"
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = href;
            }}
          >
            <div className="relative">
              <label htmlFor="msg" className="sr-only">{t.contactField}</label>
              <input
                id="msg" name="msg" type="text" value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder={t.contactField}
                className="h-16 w-full bg-surface pl-5 pr-16 text-[length:var(--step-body)] text-ink placeholder:text-muted focus:outline-2 focus:-outline-offset-2 focus:outline-accent"
              />
              <button
                type="submit"
                aria-label={t.contactSend}
                className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-accent text-accent-ink transition-transform duration-200 hover:scale-105"
              >
                <ArrowRight size={18} />
              </button>
            </div>
            <p className="mt-4 max-w-[52ch] text-[length:var(--step-body)] leading-[1.5] text-muted">{t.contactAfter}</p>
          </form>
        </div>

        <dl data-reveal style={{ "--d": "120ms" } as React.CSSProperties} className="space-y-5 text-[length:var(--step-body)] sm:col-span-5 sm:col-start-8">
          {[
            { k: "Email", v: profile.email, h: `mailto:${profile.email}` },
            { k: "WhatsApp", v: profile.whatsappDisplay, h: profile.whatsapp },
            { k: "LinkedIn", v: profile.linkedinHandle, h: profile.linkedin },
            { k: "GitHub", v: `@${profile.githubHandle}`, h: profile.github },
          ].map((r) => (
            <div key={r.k}>
              <dt className="text-muted">{r.k}</dt>
              <dd className="mt-0.5">
                <a href={r.h} target={r.h.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="underline underline-offset-4 hover:text-accent">
                  {r.v}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
