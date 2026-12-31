import { site } from "@/config/site";

export const mailto = (subject: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

export type Plan = {
  name: string;
  badge?: string;
  line: string;
  /** Shown on the page, e.g. "€19". */
  price: string;
  /** Machine-readable price for structured data. */
  amount: number;
  currency: string;
  unit: string;
  action: string;
  href: string;
  lead: string;
  features: string[];
};

/** Pricing plans. Also published as Offer structured data and in llms.txt. */
export const plans: Plan[] = [
  {
    name: "Single",
    line: "For the one pitch that matters this month.",
    price: "€19",
    amount: 19,
    currency: "EUR",
    unit: "per proposal, VAT included",
    action: site.cta,
    href: site.signupUrl,
    lead: "Includes",
    features: [
      "Free to build, pay when you publish",
      "The agent, from draft to signature",
      "Options your client can switch on and off",
      "Edits after you publish",
    ],
  },
  {
    name: "Studio",
    badge: "Best value",
    line: "For studios that pitch every month.",
    price: "€79",
    amount: 79,
    currency: "EUR",
    unit: "for five proposals, + VAT",
    action: site.cta,
    href: site.signupUrl,
    lead: "Everything in Single, plus",
    features: [
      "€15.80 per proposal",
      `Your branding, with no ${site.name} logo`,
      "Your price list and past proposals in every draft",
      "Your requests answered first",
    ],
  },
  {
    name: "Done for you",
    line: "For a finished PDF you don't have time to rebuild.",
    price: "€590",
    amount: 590,
    currency: "EUR",
    unit: "per proposal, + VAT",
    action: "Book a call",
    href: site.callUrl || mailto("Book a 15-minute call"),
    lead: "Everything in Studio, plus",
    features: [
      "A 15-minute call to agree the scope",
      "We build it from your PDF and files",
      "One round of changes",
      "Live 5 working days after we have everything",
    ],
  },
];
