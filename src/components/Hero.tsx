"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useMotionPreference } from "@/lib/useMotionPreference";
import { ArrowDown, ArrowUpRight, FileDown, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { ui } from "@/data/i18n";
import type { Lang } from "@/data/types";
import { AnimatedText } from "./AnimatedText";
import { CountUp } from "./CountUp";
import { SocialRail } from "./SocialRail";

const liveCount = projects.filter((p) => p.status === "Live" && p.liveUrl).length;
const mediaCount = projects.filter((p) => p.category === "media").length;
const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const reduce = useMotionPreference();

  // Same props either way, so server and client markup match; reduced motion
  // only removes the duration.
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: reduce ? { duration: 0 } : { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section
      id="top"
      className="relative flex items-center overflow-hidden pt-28 pb-14 sm:pt-32 lg:min-h-[88svh]"
    >
      {/* Animated background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-veil" />
        <div className="animate-drift absolute -left-[10%] top-[-18%] size-[46rem] rounded-full bg-[radial-gradient(circle,rgba(124,158,255,0.18),transparent_62%)] blur-3xl" />
        <div className="animate-drift-slow absolute -right-[14%] top-[22%] size-[40rem] rounded-full bg-[radial-gradient(circle,rgba(79,111,212,0.16),transparent_65%)] blur-3xl" />
        <div className="noise absolute inset-0 opacity-[0.035] mix-blend-overlay" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-base to-transparent" />
      </div>

      <div className="shell w-full">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
          {/* Copy */}
          <div>
            <motion.div
              {...rise(0)}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-xs text-secondary backdrop-blur"
            >
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
              </span>
              <MapPin size={13} className="text-accent" />
              {profile.location}
            </motion.div>

            {/* Name — character-by-character reveal, then a slow sheen */}
            <h1 className="mt-7 text-[clamp(2.5rem,7.5vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.045em]">
              <span className="sr-only">{profile.displayName}</span>
              <span aria-hidden>
              <AnimatedText
                as="span"
                text="MOH. EVAN"
                by="char"
                trigger="mount"
                stagger={0.035}
                delay={0.1}
                className="wordmark block"
              />
              <AnimatedText
                as="span"
                text="PRAYOGA"
                by="char"
                trigger="mount"
                stagger={0.035}
                delay={0.34}
                className="wordmark block"
              />
              </span>
            </h1>

            <motion.p
              {...rise(0.62)}
              className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-medium uppercase tracking-[0.16em] text-secondary sm:text-sm"
            >
              {profile.roles[lang].map((r, i) => (
                <span key={r} className="flex items-center gap-3">
                  {r}
                  {i < profile.roles[lang].length - 1 && (
                    <span aria-hidden className="text-line">
                      |
                    </span>
                  )}
                </span>
              ))}
            </motion.p>

            <AnimatedText
              as="h2"
              text={profile.headline[lang]}
              by="word"
              trigger="mount"
              stagger={0.05}
              delay={0.72}
              className="mt-8 block max-w-2xl text-balance text-2xl font-semibold leading-[1.22] tracking-[-0.02em] sm:text-3xl lg:text-[2.6rem]"
            />

            <motion.p
              {...rise(1.05)}
              className="mt-5 max-w-xl text-pretty text-[1rem] leading-relaxed text-secondary sm:text-lg"
            >
              {profile.intro[lang]}
            </motion.p>

            <motion.div {...rise(1.18)} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-base transition-transform hover:scale-[1.03]"
              >
                {t.viewWork}
                <ArrowDown
                  size={16}
                  className="transition-transform group-hover:translate-y-0.5"
                />
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-6 py-3.5 text-sm font-semibold text-primary backdrop-blur transition-colors hover:border-accent/60 hover:bg-surface"
              >
                {t.connect}
                <ArrowUpRight
                  size={16}
                  className="text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </motion.div>

            {profile.cv && (
              <a href={profile.cv} download className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent">
                <FileDown size={16} /> {t.cv}
              </a>
            )}

            <motion.div {...rise(1.28)} className="mt-7">
              <SocialRail />
            </motion.div>

            <motion.dl
              {...rise(1.36)}
              className="mt-9 grid max-w-lg grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line"
            >
              {[
                { v: projects.length, l: t.stats[0] },
                { v: liveCount, l: t.stats[1] },
                { v: mediaCount, l: t.stats[2] },
              ].map((s) => (
                <div key={s.l} className="bg-base px-4 py-5 text-center sm:px-5">
                  <dt className="text-2xl font-bold tabular-nums tracking-tight text-primary sm:text-3xl">
                    <CountUp to={s.v} />
                  </dt>
                  <dd className="mt-1.5 text-xs uppercase tracking-wide text-secondary">
                    {s.l}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={reduce ? { duration: 0 } : { duration: 1.1, delay: 0.35, ease: EASE }}
            className="relative mx-auto w-full max-w-[22rem] sm:max-w-sm lg:max-w-none"
          >
            {/* Glow behind the cut-out */}
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 top-[6%] -z-10 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_50%_38%,rgba(124,158,255,0.3),transparent_66%)] blur-2xl"
            />
            <div
              aria-hidden
              className="absolute inset-x-[12%] bottom-[2%] -z-10 h-24 rounded-[50%] bg-[radial-gradient(ellipse,rgba(124,158,255,0.22),transparent_72%)] blur-2xl"
            />

            <motion.div
              {...(reduce
                ? {}
                : {
                    animate: { y: [0, -12, 0] },
                    transition: {
                      duration: 7,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  })}
              className="relative"
            >
              <Image
                src={profile.portrait}
                alt={`Portrait of ${profile.name}`}
                width={1000}
                height={1522}
                priority
                sizes="(min-width:1024px) 30rem, (min-width:640px) 24rem, 20rem"
                className="relative mx-auto h-auto w-full max-w-[26rem] select-none drop-shadow-[0_28px_60px_rgba(0,0,0,0.55)]"
              />
              {/* Fade the bottom edge into the page */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-base via-base/70 to-transparent"
              />
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
