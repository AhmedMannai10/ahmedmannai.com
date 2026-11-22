# ahmedmannai.com

Next.js 14 App Router · React 18 · Tailwind v3 · Contentlayer2 · deployed on Vercel.

## Traps

**Use `npm`, not `yarn`.** `package.json` declares `packageManager: yarn@3.6.1`, but the
only lockfile in the repo is `package-lock.json` and `yarn run <script>` fails. Every
command in this project is `npm run …`.

**Design tokens live in `tailwind.config.js`, not a `globals.css`.** There is no
`globals.css` and no CSS custom properties for color — only the three `next/font`
variables. Change a color by editing the Tailwind theme.

## Design system: the green set (Nov 2026)

Brief and decisions: `~/Projects/marketing/site/BRIEF.md`. Approved mocks:
`~/Projects/marketing/site/directions/final.html` (home) and `page-case-skillscan.html`.
**The design is frozen until June 2027. Content changes only.**

- Light only. Mist ground `#EEF1EC`, never pure white. Flat muted forest `#202E28` with cream
  `#FAF4E8` for the stages (work tiles, case-study stages, the closing band). No saturated emerald.
- One accent, `green` `#2E5E4A`, for links, focus rings and hand marks. Status dots
  (live, sale, building, shelved) carry their own colours because they mean something.
- Type: `font-display` Bricolage Grotesque (headings), `font-sans` Figtree (text),
  `font-hand` Caveat (handwritten notes on forest, in `note` yellow). No all-caps labels,
  no monospace outside code.
- Soft corners: `rounded-tile` 28, `rounded-card` 20, `rounded-thumb` 14, pills for buttons.
- A fine grain covers the page (`.grain` on body, `.stage` on forest surfaces).
- Body text 17px, never under 15px. Tap targets at least 44px. Lines under about 62ch.
- Shared pieces live in `components/ui.tsx` (WRAP, buttons, PageHead, Crumb, StatusPill,
  CloseBand). The homepage (`app/Main.tsx`) carries its own copies of the same classes.
- Every page except `/book` and `/tags` ends with `<CloseBand />`.

### Honesty rules

- Status labels are true. Kawer/SportzMe never shipped. Only SkillScan has a case study.
- No commit counts, no client or plant names, nothing about a job search.
- "10+ apps built, 5 shipped" is never rounded up. Numbers come from
  `~/Projects/marketing/knowledge/`, with their date.

## Content

- `data/homeData.ts`: homepage tiles, roles, skills, products, featured posts, portrait.
- `data/workData.ts`: every project on `/apps`, and `hiddenFromWritingIndex` (posts that keep
  their URL but leave the Writing index).
- `data/videosData.ts`: videos, newest sorted first at render. Add each Sunday's video here.
- `app/apps/skillscan/page.tsx`: the case study, copy inline.
