# Jahongir Xannazarov — Portfolio

Personal site of Jahongir Xannazarov, Frontend & Mobile Engineer at Steppe Venture Builders (Tashkent).
English and Uzbek, dark-first, with case studies of five production products.

## Stack

- **Next.js 16.4** (App Router, Cache Components, Partial Prefetching, Turbopack) · **React 19.3** · TypeScript strict
- **Tailwind CSS v4** with OKLCH design tokens · **shadcn/ui** (Base UI) · **Motion** (`LazyMotion`)
- i18n via `next/root-params` + JSON dictionaries · `next-themes` · Vercel Analytics
- Vitest (unit) · Playwright (e2e + axe accessibility)

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000 → redirects to /en or /uz
```

| Script              | What it does                                         |
| ------------------- | ---------------------------------------------------- |
| `npm run build`     | Production build                                     |
| `npm start`         | Serve the production build                           |
| `npm run typecheck` | Generate route types and run `tsc`                   |
| `npm run lint`      | ESLint                                               |
| `npm test`          | Vitest unit tests                                    |
| `npm run test:e2e`  | Playwright against `BASE_URL` (start the app first)  |
| `npm run format`    | Prettier with Tailwind class sorting                 |

## Structure

```
src/
  app/
    [locale]/              Root layout, home, case studies (/work/[slug]), OG image, 404
    global-not-found.tsx   404 for URLs outside any locale
    sitemap.ts robots.ts icon.tsx
  components/
    home/                  Hero, About, Experience, Contact
    device-stage.tsx       Browser / phone / duo frames for project screens
    command-menu.tsx       ⌘K / Ctrl K palette
    ui/                    shadcn/ui primitives
  content/
    projects.ts            Case-study content (EN + UZ) and image references
    profile.ts             Contact details and skills
  i18n/                    Locales, dictionaries, Accept-Language negotiation
  proxy.ts                 Redirects unprefixed paths to a locale
public/work/<slug>/        Optimised WebP screenshots
```

## Editing content

- **Text** — UI strings live in `src/i18n/dictionaries/{en,uz}.json`; both files must keep the same shape (enforced by a test).
- **Projects** — add or edit entries in `src/content/projects.ts`. Put screenshots in `public/work/<slug>/`; the content test fails if a referenced image is missing.
- **CV** — replace `public/resume.pdf`.

## Deployment

Deploy to Vercel. Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-domain.com`) so canonical URLs, the sitemap and OG images use the right origin.
