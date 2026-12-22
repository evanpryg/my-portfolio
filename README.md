# Moh. Evan Prayoga — Portfolio

Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Motion. Indonesian at `/`,
English at `/en`, one page per project at `/projects/<slug>`.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Where to edit

| What | File |
| --- | --- |
| Projects (titles, short descriptions, links, images) | `src/data/projects.ts` |
| Project categories | `src/data/categories.ts` |
| Name, roles, contacts, CV, site URL | `src/data/profile.ts` |
| Achievements and journey | `src/data/journey.ts` |
| About and experiments | `src/data/content.ts` |
| Skills | `src/data/skills.ts` |
| Interface text in both languages | `src/data/i18n.ts` |

## Add a project

Add one `p(...)` entry to `src/data/projects.ts`: slug, name, category, status,
an Indonesian and an English sentence, then optional links and images. The lists,
counts, filters and both detail pages follow automatically.

Put screenshots in `public/assets/projects/`. Use a **new filename** when you
replace an image, because optimised images are cached by URL.

**Privacy:** never link or screenshot a page that shows real personal data
(students, finances). A sign-in screen is fine.

## Add your CV

Save it as `public/assets/cv.pdf` and set `cv: "/assets/cv.pdf"` in
`profile.ts`. The download button appears on its own.

## Achievements

Confirm every entry in `src/data/journey.ts` before publishing. Add `proofUrl`
with a certificate link to show a "view proof" link.

## Portrait and social preview

The portrait is a transparent PNG (`public/assets/portrait-v2.png`). The image
shown when the site is shared is `public/assets/og.png` (1200×630).

## Deploy

Push to GitHub. Vercel builds it with no environment variables. If the domain
changes, update `seo.url` in `profile.ts`.
