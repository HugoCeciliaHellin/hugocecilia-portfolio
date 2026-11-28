# hugocecilia.com

Personal portfolio of **Hugo Cecilia Hellín** — junior software engineer based in Madrid.
Live at **https://hugocecilia.com** (English at `/en/`, Spanish at `/es/`).

## Stack

- [Astro](https://astro.build) (static output) + TypeScript
- Tailwind CSS v4
- React — only for the interactive FDIR state-machine demo on the Asterion One case study (an Astro island)
- Astro i18n (`en`, `es`, locale-prefixed URLs), `@astrojs/sitemap`, hreflang alternates
- Deployed as a Cloudflare Worker with static assets (`wrangler`), custom domains `hugocecilia.com` and `www.hugocecilia.com` (www → apex 301)

## Project layout

```
src/
  i18n/ui.ts               UI strings per locale + helpers
  data/content.{en,es}.ts  Page content per locale (profile, projects, experience…)
  data/shared.ts           Links, repo URLs, skills
  layouts/Base.astro       <head>, SEO/OG/hreflang, status bar
  components/              Sidebar, ProjectCard, ArchitectureDiagram, FdirDemo (React)…
  pages/index.astro        "/" → /en/ or /es/ by saved choice / browser language
  pages/[lang]/            Home and case study per locale
  pages/404.astro          Bilingual 404
scripts/assets.mjs         Generates photo (WebP/JPG), OG images and PNG favicons
worker/index.js            www → apex redirect + security headers, then serves ./dist
public/cv/                 CV PDFs (EN / ES)
```

## Run locally

Requires Node.js 22.12+.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # assets + static build into ./dist
npm run preview   # serve ./dist
npm run check     # type-check
```

To edit text, change `src/data/content.en.ts` / `content.es.ts` (content) or `src/i18n/ui.ts` (UI labels).
To change the photo, replace `assets/photo-source.jpg` and rebuild.
A full description of every page, section, component and design token (in Spanish) is in
[`docs/DESIGN-GUIDE.md`](docs/DESIGN-GUIDE.md).

## Editing the timeline / Editar la línea de tiempo

The "Path / Trayectoria" section is generated from **one file**: `src/data/timeline.ts`.
Each entry is one object in the `timeline` array, shown in array order (keep it oldest → newest).

```ts
{
  id: 'acme',                                   // unique, no spaces
  period: { en: 'Sep 2026 – now', es: 'sep. 2026 – actualidad' },
  start: '2026-09',                             // YYYY or YYYY-MM (machine-readable)
  title: { en: 'Software Engineer', es: 'Ingeniero de Software' },
  org: 'ACME · Madrid',                         // or { en: '…', es: '…' } if it needs translating
  description: { en: 'One short sentence.', es: 'Una frase corta.' },
  type: 'work',                                 // 'education' | 'work' | 'milestone'
  link: { href: 'https://acme.com', label: { en: 'Website', es: 'Web' } }, // optional
  current: true,                                // optional: highlighted with the pulsing dot
},
```

- **Add an entry:** paste a new object at the right position in the array.
- **Change "now":** move `current: true` to the new current entry (and remove it from the old one,
  or delete the old "Looking for a job / Buscando trabajo" entry once you have a job).
- `link.href` can be absolute (`https://…`) or a page of this site without the locale
  (e.g. `projects/padeliox/` → `/en/projects/padeliox/` or `/es/projects/padeliox/`).
- Keep descriptions to one short sentence: on desktop the entries sit side by side.
- Then `npm run build` (or `npm run dev` to preview) and `npm run deploy`.

**ES —** La sección "Trayectoria" sale de un único archivo, `src/data/timeline.ts`. Para añadir un hito,
copia un objeto del array `timeline`, pégalo en su posición cronológica y rellena los textos `en` y `es`.
Marca con `current: true` la entrada actual (punto que parpadea). Después, `npm run build` y `npm run deploy`.

## Deploy

Manual deploy from your machine:

```bash
npx wrangler login   # once, opens the browser
npm run deploy       # build + wrangler deploy
```

### Optional: deploy on push (GitHub Actions)

`.github/workflows/deploy.yml` deploys on every push to `main` once these repository secrets exist
(GitHub → repo → Settings → Secrets and variables → Actions → New repository secret):

1. `CLOUDFLARE_ACCOUNT_ID` — your Cloudflare account ID (Cloudflare dashboard → Workers & Pages → right sidebar).
2. `CLOUDFLARE_API_TOKEN` — create it at Cloudflare dashboard → My Profile → API Tokens → **Create Token** →
   template **"Edit Cloudflare Workers"** → restrict *Account Resources* to your account and *Zone Resources* to
   `hugocecilia.com` → Create → copy the token into the secret.

Without the secrets the workflow simply skips.
