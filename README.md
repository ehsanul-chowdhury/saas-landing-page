# Landing page template

A production-ready SaaS landing site: Next.js 16, React 19, TypeScript and plain CSS, with SEO and GEO (generative engine optimisation) built in. "Proffer" is a placeholder product. Swap in your own brand and copy and it's ready to ship.

## Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Make it yours

| What                                              | Where                                           |
| ------------------------------------------------- | ----------------------------------------------- |
| Name, tagline, headline, keywords, email, socials | `src/config/site.ts` → `site`                   |
| Company details (unlocks legal pages for search)  | `src/config/site.ts` → `company`                |
| AI crawler policy (GEO)                           | `src/config/site.ts` → `crawlers`               |
| Header and footer links                           | `src/config/site.ts` → `nav`, `footerLinks`     |
| Pages in the sitemap and llms.txt                 | `src/config/routes.ts`                          |
| FAQ and pricing (also used by structured data)    | `src/content/faq.ts`, `src/content/pricing.ts`  |
| Demo proposal                                     | `src/content/proposals.ts`                      |
| Section copy                                      | `src/components/home/`                          |
| Logo mark                                         | `src/components/ui/mark.ts`, `src/app/icon.svg` |
| Colours and type                                  | `src/styles/base.css`                           |
| Domain, signup webhook, booking link              | `.env.local` (see `.env.example`)               |

See [docs/PROJECT.md](docs/PROJECT.md) for the launch checklist.

## SEO and GEO

Everything below is generated from the config, so it stays correct when you rebrand.

- **Meta tags:** title template, description, keywords, canonical URL, Open Graph and X cards on every page (`src/lib/seo.ts` → `pageMetadata`).
- **Structured data (JSON-LD):** Organization, WebSite, SoftwareApplication with offers, FAQPage and BreadcrumbList (`src/lib/schema.ts`).
- **Share images:** `/opengraph-image`, `/twitter-image` and `/apple-icon`, drawn from your name, headline and logo.
- **Crawling:** `/sitemap.xml` from `routes.ts`, `/robots.txt` that blocks private paths, and `/manifest.webmanifest`.
- **GEO:** `/llms.txt`, a plain-text summary of pages, pricing and FAQ for AI assistants, plus explicit rules for GPTBot, ClaudeBot, PerplexityBot, Google-Extended and others. Set `crawlers.allowAi` to `false` to block them.
- **Drafts stay hidden:** `/login`, 404 and the legal pages (until `company` is filled in) are `noindex`.
- **Security headers:** HSTS, nosniff, frame denial, referrer and permissions policies (`next.config.ts`).

To add a page, create `src/app/<page>/page.tsx`, export `metadata = pageMetadata({ title, description, path })`, and add it to `src/config/routes.ts`.

## Folders

```
src/
  app/            Routes, plus SEO files (sitemap, robots, manifest, llms.txt, share images)
  components/
    layout/       Header, footer, page shells
    home/         Homepage sections, one file each
    proposal/     Sample proposal page
    forms/        Email form, sign-up card
    effects/      Pixel panels, cursor tail, smooth scroll
    seo/          JSON-LD renderer
    ui/           Logo, button, tabs, frame
  config/         site.ts (brand, SEO, company) and routes.ts (page list)
  content/        FAQ, pricing, demo proposal
  lib/            seo.ts, schema.ts, email.ts
  styles/         CSS, split the same way as components
  assets/fonts/
public/images/
```

## Scripts

| Command                       | What it does                                        |
| ----------------------------- | --------------------------------------------------- |
| `npm run dev`                 | Local development                                   |
| `npm run build` / `npm start` | Production build and server                         |
| `npm run typecheck`           | TypeScript check                                    |
| `npm run format`              | Format with Prettier (`format:check` to only check) |
| `npm run check`               | Typecheck, format check and build. CI runs the same |
