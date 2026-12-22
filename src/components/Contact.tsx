import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { AnimatedText } from "./AnimatedText";
import { WhatsappIcon } from "./icons";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-line bg-surface/40 px-6 py-14 sm:px-12 sm:py-20 lg:px-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-veil opacity-50" />
        <div className="animate-drift absolute -right-[12%] -top-[40%] size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(124,158,255,0.16),transparent_65%)] blur-3xl" />
      </div>

      <Reveal>
        <p className="eyebrow">Contact</p>
      </Reveal>

      <AnimatedText
        as="h2"
        text="Let’s build something that matters."
        by="word"
        stagger={0.05}
        className="mt-4 block max-w-3xl text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.025em] sm:text-4xl lg:text-5xl"
      />

      <Reveal delay={0.05}>
        <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-secondary">
          Open to collaboration on EdTech, school systems, applied AI, and digital
          products — and always happy to talk about teaching mathematics.
        </p>
      </Reveal>

      {/* Primary actions */}
      <Reveal delay={0.08}>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-base transition-transform hover:scale-[1.03]"
          >
            <WhatsappIcon size={15} />
            Chat on WhatsApp
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-6 py-3.5 text-sm font-semibold text-primary backdrop-blur transition-colors hover:border-accent/60 hover:bg-surface"
          >
            <Mail size={15} className="text-accent" />
            Send an email
          </a>
          <span className="inline-flex items-center gap-2 text-[13px] text-secondary">
            <MapPin size={14} className="text-accent" />
            {profile.location}
          </span>
        </div>
      </Reveal>

      {/* Email card + every social */}
      <Reveal delay={0.14}>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <li>
            <a
              href={`mailto:${profile.email}`}
              className="group flex h-full items-center gap-4 rounded-xl border border-line bg-base px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-surface text-accent transition-colors group-hover:border-accent/40">
                <Mail size={16} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] uppercase tracking-[0.14em] text-secondary">
                  Email
                </span>
                <span className="mt-0.5 block truncate text-[14px] font-medium text-primary">
                  {profile.email}
                </span>
              </span>
            </a>
          </li>

          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-center gap-4 rounded-xl border border-line bg-base px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-surface text-accent transition-colors group-hover:border-accent/40">
                  <s.icon size={16} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-secondary">
                    {s.label}
                  </span>
                  <span className="mt-0.5 block truncate text-[14px] font-medium text-primary">
                    {s.handle}
                  </span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="shrink-0 text-secondary transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
