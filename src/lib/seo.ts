import type { Metadata } from "next";
import { site } from "@/config/site";

/** Turns a site path like "/demo" into a full URL on the live domain. */
export const absoluteUrl = (path = "/") => new URL(path, `${site.url}/`).toString();

type PageSeo = {
  title?: string;
  description?: string;
  /** Path of the page, used for the canonical URL and share links. */
  path: string;
  /** Keep the page out of search results (it still follows links). */
  noindex?: boolean;
};

/**
 * Metadata for one page: title, description, canonical URL and matching
 * Open Graph / X card fields. The share image comes from `opengraph-image`.
 */
export function pageMetadata({ title, description, path, noindex }: PageSeo): Metadata {
  const shareTitle = title ? `${title} · ${site.name}` : `${site.name} · ${site.tagline}`;
  const shareDescription = description ?? site.description;
  return {
    title,
    description: shareDescription,
    alternates: { canonical: path },
    // Next replaces (not merges) these objects per page, so repeat the shared fields.
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.locale,
      title: shareTitle,
      description: shareDescription,
      url: path,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: shareTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: shareDescription,
      images: ["/twitter-image"],
      ...(site.xHandle && { site: `@${site.xHandle}`, creator: `@${site.xHandle}` }),
    },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}
