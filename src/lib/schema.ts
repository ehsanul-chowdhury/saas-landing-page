/**
 * Schema.org structured data (JSON-LD). Search engines use it for rich results,
 * and AI assistants use it to understand and cite the product accurately.
 */
import { company, isDraft, site } from "@/config/site";
import { faq } from "@/content/faq";
import { plans } from "@/content/pricing";
import { absoluteUrl } from "./seo";

type Thing = Record<string, unknown>;

const orgId = absoluteUrl("/#organization");
const siteId = absoluteUrl("/#website");

export const sameAs = Object.values(site.social).filter(Boolean);

export function organizationSchema(): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": orgId,
    name: isDraft ? site.name : company.name,
    brand: site.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/icon.svg"),
    email: site.email,
    ...(company.founded && { foundingDate: company.founded }),
    ...(!isDraft && { address: company.address }),
    ...(sameAs.length > 0 && { sameAs }),
    contactPoint: { "@type": "ContactPoint", email: site.email, contactType: "customer support" },
  };
}

export function websiteSchema(): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": siteId,
    name: site.name,
    url: absoluteUrl("/"),
    description: site.description,
    inLanguage: site.language,
    publisher: { "@id": orgId },
  };
}

export function softwareSchema(): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.name,
    description: site.description,
    url: absoluteUrl("/"),
    applicationCategory: site.category,
    operatingSystem: "Web",
    publisher: { "@id": orgId },
    offers: plans.map((p) => ({
      "@type": "Offer",
      name: p.name,
      description: p.line,
      price: p.amount,
      priceCurrency: p.currency,
      url: absoluteUrl("/#pricing"),
    })),
  };
}

export function faqSchema(): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: absoluteUrl(t.path),
    })),
  };
}
