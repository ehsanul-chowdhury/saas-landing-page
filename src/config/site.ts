/**
 * Everything you change to reuse this template lives in this file:
 * brand, links, SEO defaults, company details and crawler policy.
 * Page copy lives in `src/content/` and `src/components/home/`.
 */

const url = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

export const site = {
  name: "Proffer",
  tagline: "Proposals that live on a link",
  /** Used as the homepage <h1>-style headline in share images. */
  headline: "Interactive proposals your clients say yes to.",
  description:
    "Proffer turns your proposal into a live page you send as a link. Prices update when your client picks options, and they sign right there.",
  /** One-line category used by structured data, e.g. "BusinessApplication". */
  category: "BusinessApplication",
  keywords: [
    "interactive proposals",
    "proposal software",
    "client proposals",
    "e-signature proposals",
    "proposal templates for studios",
  ],
  url,
  locale: "en_US",
  language: "en",
  themeColor: "#faf9f7",
  brandColor: "#101216",
  email: "hello@example.com",
  cta: "Start building free",
  signupUrl: "/signup",
  signinUrl: "/login",
  demoUrl: "/demo",
  callUrl: process.env.NEXT_PUBLIC_CALL_URL || undefined,
  /** Public profiles. Fill in the ones you have; empty ones are skipped. */
  social: {
    x: "", // e.g. "https://x.com/yourhandle"
    linkedin: "",
    github: "",
    youtube: "",
  },
  /** X (Twitter) @handle for share cards, without the @. */
  xHandle: "",
};

export const company = {
  name: "[Company name]",
  address: "[Street, postcode, city, country]",
  law: "[Country]",
  updated: "[Date]",
  /** Year the product launched, for structured data. */
  founded: "",
};

/** True until the company details above are filled in. Keeps legal pages out of search. */
export const isDraft = company.name.startsWith("[");

/**
 * Generative engine optimisation (GEO): which AI crawlers may read the site.
 * Allowing them lets assistants like ChatGPT, Claude and Perplexity cite you.
 */
export const crawlers = {
  allowAi: true,
  ai: [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    "PerplexityBot",
    "Perplexity-User",
    "Google-Extended",
    "Applebot-Extended",
    "CCBot",
  ],
  /** Paths no crawler should index. */
  private: ["/api/", "/login"],
};

export const nav = [
  { label: "How it works", href: "/#how" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

export const footerLinks: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Live demo", href: site.demoUrl },
      { label: "How it works", href: "/#how" },
      { label: "Pricing", href: "/#pricing" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Get started",
    links: [
      { label: site.cta, href: site.signupUrl },
      { label: "Sign in", href: site.signinUrl },
      { label: "Contact", href: `mailto:${site.email}` },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];
