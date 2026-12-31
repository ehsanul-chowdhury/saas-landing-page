import type { MetadataRoute } from "next";
import { crawlers, site } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  const disallow = crawlers.private;
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      // GEO: name AI crawlers explicitly so the policy is clear either way.
      {
        userAgent: crawlers.ai,
        ...(crawlers.allowAi ? { allow: "/", disallow } : { disallow: "/" }),
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
