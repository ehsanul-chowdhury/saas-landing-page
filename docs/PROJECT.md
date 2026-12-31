# Project notes

## Before you launch

1. **Brand:** name, tagline, headline, description, keywords, email and social links in `src/config/site.ts`. The share images, manifest, structured data and llms.txt all follow from it.
2. **Domain:** set `NEXT_PUBLIC_SITE_URL` (for example `https://yourdomain.com`) before building. Canonical URLs, the sitemap, robots.txt, llms.txt and share links use it. Without it they point at localhost.
3. **Company details:** the `company` block in `src/config/site.ts`. Until it's filled in, legal pages show a draft note and stay out of search and the sitemap. The bracketed parts in `src/app/privacy` and `src/app/terms` need filling in too, and a lawyer should check the result.
4. **Product claims:** features, prices, the refund promise and FAQ answers describe the placeholder product. Make each one true for your product or remove it. Prices live in `src/content/pricing.ts` and feed the structured data, so keep `amount` in step with `price`.
5. **Logo:** `src/components/ui/mark.ts` (paths on a 24×24 grid) and `src/app/icon.svg`.
6. **Email forms:** set `NEWSLETTER_WEBHOOK_URL`. The site POSTs `{ "email": "...", "source": "signup" | "updates" }` to it. Until it's set, forms tell visitors that signups aren't connected.
7. **Booking link:** set `NEXT_PUBLIC_CALL_URL` to a Cal.com or Calendly page. Until it's set, "Book a call" opens an email.
8. **Accounts:** `/signup` and `/login` only collect emails. There is no login system.
9. **AI crawlers:** allowed by default so assistants can cite you. Set `crawlers.allowAi` to `false` in `src/config/site.ts` to opt out.
10. **After deploying:** submit `https://yourdomain.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools, and check the homepage in Google's Rich Results Test.

## Pages

| Address              | Page                                              | Text lives in                                            |
| -------------------- | ------------------------------------------------- | -------------------------------------------------------- |
| `/`                  | Homepage                                          | `src/components/home/`, `src/content/`                   |
| `/demo`              | Working sample proposal: options change the total | `src/content/proposals.ts`                               |
| `/signup`, `/login`  | Sign-up and sign-in forms                         | `src/app/signup`, `src/app/login`                        |
| `/privacy`, `/terms` | Legal drafts                                      | `src/app/privacy`, `src/app/terms`, `src/config/site.ts` |
| Any wrong address    | 404 page                                          | `src/app/not-found.tsx`                                  |

Generated files: `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/manifest.webmanifest`, `/opengraph-image`, `/twitter-image`, `/apple-icon`, `/icon.svg`.

## Credits

The font is Inter 4.1 (SIL Open Font License, in `src/assets/fonts/`), trimmed to Latin characters. Photos come from Lorem Picsum (Unsplash). AI tool icons are from `@lobehub/icons` (MIT); the logos belong to their owners.
