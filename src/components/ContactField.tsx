"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ui } from "@/data/i18n";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import type { Lang } from "@/data/types";
import { Split } from "./Split";

/** No backend: the field composes a mailto, so nothing is sent to this site. */
export function ContactField({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const [msg, setMsg] = useState("");
  const href = `mailto:${profile.email}?subject=${encodeURIComponent(t.contactSubject)}&body=${encodeURIComponent(msg)}`;

  return (
    <section id="contact" className="edge scroll-mt-20 py-16 sm:py-24">
      <div className="grid gap-12 sm:grid-cols-12 sm:gap-8">
        <div className="sm:col-span-7">
          <h2 data-reveal="split" className="display text-[length:var(--step-head)]">
            <Split text={t.contactPrompt1} />
            <br />
            <Split text={t.contactPrompt2} from={2} />
          </h2>

          <form
            data-reveal
            style={{ "--d": "200ms" } as React.CSSProperties}
            className="mt-8 max-w-[34rem]"
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = href;
            }}
          >
            <label htmlFor="msg" className="sr-only">{t.contactField}</label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="msg" name="msg" type="text" value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder={t.contactField}
                className="min-h-13 flex-1 rounded-full bg-surface px-5 py-3.5 text-[length:var(--step-body)] text-ink placeholder:text-muted focus:outline-2 focus:-outline-offset-2 focus:outline-accent"
              />
              <button
                type="submit"
                className="inline-flex min-h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[length:var(--step-small)] font-semibold text-bg transition-colors hover:bg-accent"
              >
                {t.contactSend}
                <ArrowUpRight size={15} />
              </button>
            </div>
            <p className="mt-4 max-w-[52ch] text-[length:var(--step-small)] text-muted">{t.contactAfter}</p>
          </form>
        </div>

        <dl data-reveal="rows" className="grid gap-5 text-[length:var(--step-body)] sm:col-span-4 sm:col-start-9 sm:self-end">
          {[{ k: "Email", v: profile.email, h: `mailto:${profile.email}` }, ...socials.slice(0, 3).map((s) => ({ k: s.label, v: s.handle, h: s.href }))].map((r, i) => (
            <div key={r.k} data-row style={{ "--i": i } as React.CSSProperties} className="border-b border-surface-2 pb-3">
              <dt className="text-[length:var(--step-small)] text-muted">{r.k}</dt>
              <dd className="mt-0.5">
                <a href={r.h} target={r.h.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="font-medium underline underline-offset-4 hover:text-accent">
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
