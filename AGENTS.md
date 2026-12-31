# Project rules

A reusable SaaS landing page template: Next.js 16 (App Router), React 19, TypeScript and plain CSS. "Proffer" is a placeholder brand.

## Where things live

- **Brand, SEO, company, AI crawler policy:** `src/config/site.ts`. Change values here, never hard-code the name, email, URLs or links elsewhere.
- **Page list** (sitemap, llms.txt): `src/config/routes.ts`.
- **Copy and data:** FAQ and pricing in `src/content/` (they also feed JSON-LD and llms.txt), section copy in `src/components/home/`.
- **SEO helpers:** `src/lib/seo.ts` (`pageMetadata`, `absoluteUrl`) and `src/lib/schema.ts` (JSON-LD builders), rendered with `src/components/seo/JsonLd.tsx`.
- **Styles:** `src/styles/`, one file per component or section, imported from `src/styles/index.css`. Colours and type come from the variables in `src/styles/base.css`.

## Rules

- Every new page exports `metadata = pageMetadata({ title, description, path })` and is added to `src/config/routes.ts`. Private or unfinished pages pass `noindex: true` and get `hidden: true`.
- Keep prices in `src/content/pricing.ts` in step: the shown `price` and the numeric `amount` must match.
- Plain CSS only. No Tailwind, UI kits or CSS-in-JS. Use the existing `--*` variables instead of new raw colours.
- No new dependencies unless there is no reasonable way without one.
- Keep it accessible: one `<h1>` per page, labelled controls, alt text on images, no horizontal overflow, reduced-motion support.
- No invented proof: no fake testimonials, customer logos or user counts.
- Delete code, files and CSS you make unused. No commented-out code.

## Before you finish

```bash
npm run check
```

That runs the typecheck, the Prettier check and a production build. Then open the changed pages in `npm run dev` and check them in the browser.

## Commits

Short imperative subject, plain English body. No AI co-author or attribution lines.
