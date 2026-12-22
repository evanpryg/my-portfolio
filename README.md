# Moh. Evan Prayoga — Portfolio

Personal portfolio and digital identity for **Moh. Evan Prayoga, S.Pd.** — Educator,
Digital Innovator and AI Enthusiast, based in Sidoarjo, East Java.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Motion and Lucide.
All project content is data-driven: **adding a project requires no UI changes.**

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build
npm run start    # serve the production build
```

Requires Node.js 20 or newer.

---

## Project structure

```
src/
  app/
    layout.tsx          Root layout, fonts, SEO + Open Graph metadata
    page.tsx            Assembles the nine sections
    not-found.tsx       404
    globals.css         Design tokens, utilities, animations
  components/
    Nav.tsx             Sticky nav, scroll-spy, mobile menu
    Hero.tsx            Section 1
    About.tsx           Section 2
    Work.tsx            Section 3 — filters, search, grid
      ProjectCard.tsx
      ProjectModal.tsx  Section 4 — case study detail view
    CaseStudies.tsx     Section 4 — editorial list
    Journey.tsx         Section 5
    Skills.tsx          Section 6
    Experiments.tsx     Section 7
    Beyond.tsx          Section 8
    Contact.tsx         Section 9
    Footer.tsx  BackToTop.tsx  Section.tsx  Reveal.tsx
    StatusBadge.tsx  icons.tsx
  data/
    types.ts            Project / CaseStudy interfaces
    projects.ts         ← the inventory. Edit this to add projects.
    learning-media.ts   The 16 interactive learning modules
    profile.ts          Name, contact links, portrait
    journey.ts          Timeline entries
    skills.ts           Skill groups
    content.ts          About, Experiments, Beyond the Code
public/
  assets/projects/      Project screenshots (26 files)
  favicon.svg
```

---

## Adding a new project

Append one object to the `coreProjects` array in **`src/data/projects.ts`**.
Everything downstream — the filter chips and their counts, search, the featured
strip, the project count in the Hero and section leads, and the detail modal —
derives from that array automatically.

```ts
{
  id: "my-project",                       // unique
  name: "My Project",
  slug: "my-project",                     // unique, URL-safe
  category: "EdTech Platform",            // must be one of the five in types.ts
  description: "One line for the card.",
  longDescription: "A paragraph for the detail view.",
  problem: "What this project addresses.",
  contribution: "What you personally built.",
  technologies: ["Next.js", "TypeScript"],
  liveUrl: "https://example.com",         // or null
  githubUrl: "https://github.com/...",    // or null
  thumbnail: "/assets/projects/my-project.png", // or null
  gallery: ["/assets/projects/my-project.png"],
  status: "Live",                         // Live | Prototype | Development | Archived
  featured: false,
  year: "2026",
  note: "Optional caveat shown as a highlighted notice.",
  caseStudy: null,                        // or the full object — see below
}
```

**Adding a category.** Add it to the `ProjectCategory` union in `src/data/types.ts`
and to `CATEGORY_ORDER` in `src/data/projects.ts`. Categories with no projects
never render as filters, so the order list can safely run ahead of the content.

**Adding a case study.** Replace `caseStudy: null` with an object containing
`overview`, `problem`, `objectives[]`, `role`, `process[{title, detail}]`,
`keyFeatures[]`, `outcomes[]` and `lessons[]`. The project then appears in the
Case Studies section and gains a "Case Study" button on its card.

**Adding a screenshot.** Drop a PNG into `public/assets/projects/` and reference
it as `/assets/projects/<file>.png`. 1440×900 captures of the most visually
interesting part of the page work best. Cards crop to 16:10 from the top.

Avoid using a sign-in screen or a setup/error notice as a thumbnail. Capture a
real in-app view instead — and where a project's public URL only ever shows a
login, set `thumbnail: null`. The card then renders a designed fallback
(`ProjectFallback`): the project's monogram, its first three technologies, and a
label reading either *Preview behind sign-in* (when `liveUrl` is set) or
*Not publicly deployed* (when it is not).

Extra entries in `gallery` beyond the first appear as a thumbnail strip inside
the project's detail view — useful for showing two or three screens of one app.

**Adding a learning module.** Append a seed to the `seeds` array in
`src/data/learning-media.ts`; the `Project` object is generated from it.

---

## Updating personal details

Everything personal lives in **`src/data/profile.ts`**:

| Field | Notes |
| --- | --- |
| `email` | Taken from the signed-in Google account visible during the build — **confirm before deploying publicly.** |
| `github` | Verified: https://github.com/evanpryg |
| `linkedin`, `instagram`, `tiktok`, `youtube` | Supplied by Evan for public use. |
| `whatsapp` | Built from `WHATSAPP_E164` at the top of the file — digits only, country code first, no `+`. |
| `website` | Empty. Add a URL and it appears automatically. |
| `portrait` | `/assets/portrait.png` — a background-removed cut-out shown over the Hero gradient. |

Social links live in `src/data/socials.ts`, which reads from `profile.ts`. An entry
with an empty URL is filtered out, so clearing a field in `profile.ts` removes that
link from the Hero rail, the Contact grid and the Footer at once. To add a network,
add the field to `profile.ts`, an icon to `src/components/icons.tsx`, and one entry
to `socials.ts`.

### Replacing the portrait

The Hero expects a **cut-out PNG with a transparent background**, not a photo on
white — it is composited over a gradient. Save the new file as
`public/assets/portrait.png`. If you only have a photo on a plain background,
`scripts/` is not required: any background-removal tool works, as long as the
result is a transparent PNG roughly 1000 px wide.

`seo.url` in the same file feeds `metadataBase` and the Open Graph tags —
set it to the real domain before deploying.

---

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. At [vercel.com/new](https://vercel.com/new), import that repository.
3. Vercel detects Next.js automatically — no build settings to change
   (Build Command `next build`, Output `.next`).
4. Click **Deploy**.

No environment variables are required; the site is fully static.

**Before the first public deploy:**

- Confirm the email address in `profile.ts`.
- Set `seo.url` to the production domain.
- Optionally add `public/assets/og.png` (1200×630) and reference it under
  `openGraph.images` in `src/app/layout.tsx`.

A custom domain is added under **Project → Settings → Domains**.

### Other hosts

The site has no server-side dependencies. For a static export, add
`output: "export"` to `next.config.ts` and run `npm run build`; the result in
`out/` can be served from Netlify, GitHub Pages or any static host.

---

## Content accuracy

This portfolio is deliberately conservative about claims:

- Every `liveUrl` returned HTTP 200 when verified, and the pages were opened to
  confirm what they actually serve.
- Projects whose public deployment is incomplete or protected carry a `note`
  saying so rather than being presented as fully working.
- Private repositories are excluded.
- No metrics, awards, dates or URLs are included that were not read from the
  source repositories, the live pages, or Evan's own materials.
- Skills list only technologies that appear in a project in this inventory.
- Unfinished work lives in **Ideas & Experiments**, kept separate from shipped
  products.

Keep that standard when adding entries.

---

## Design system

| Token | Value |
| --- | --- |
| Background | `#080B12` |
| Surface | `#111827` |
| Surface 2 | `#161F33` |
| Primary text | `#E8EEF8` |
| Accent | `#7C9EFF` |
| Secondary text | `#8994A8` |
| Line / border | `#1E2A40` |

Typeface: **Plus Jakarta Sans** via `next/font`.
Tokens are defined in the `@theme` block of `src/app/globals.css` and are
available as Tailwind utilities (`bg-surface`, `text-accent`, `border-line`, …).

### Motion

| Component | Used for |
| --- | --- |
| `AnimatedText` | Word- or character-by-character reveals (hero name, headlines, section titles). |
| `Reveal` | Scroll-triggered fade-and-lift for blocks. |
| `Stagger` / `StaggerItem` | Sequenced reveals for lists. |
| `CountUp` | Hero statistics counting up on first view. |

Every one of them checks `prefers-reduced-motion` and renders statically when
the user asks for less motion — `CountUp` shows its final value immediately and
`AnimatedText` skips the per-unit wrappers entirely. CSS animations are disabled
by the same media query in `globals.css`.

Motion writes its `initial` state into the server-rendered HTML, so a `<noscript>`
rule in `src/app/layout.tsx` forces that content visible when JavaScript is off.
Keep it if you add more animated copy.
