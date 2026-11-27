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
