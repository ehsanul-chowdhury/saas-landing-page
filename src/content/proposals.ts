export type Proposal = {
  client: string;
  mark: string;
  image: string;
  accent: string;
  headline: [string, string];
  about: string;
  weeks: number;
  validUntil: string;
  options: { name: string; detail: string; price: number; on: boolean; fixed?: boolean }[];
  timeline: { name: string; from: number; to: number }[];
};

export const demo: Proposal = {
  client: "Halden Outdoor",
  mark: "HALDEN",
  image: "/images/cover.jpg",
  accent: "#101216",
  headline: ["A quieter way", "up the mountain."],
  about:
    "Halden makes gear that lasts, and the current site talks about it like everyone else does. We'd strip it back to the products and the places they get used, then build a shop your own team can run.",
  weeks: 10,
  validUntil: "30 March",
  options: [
    {
      name: "Identity",
      detail: "Wordmark, color, type and the rules that hold them together.",
      price: 9500,
      on: true,
      fixed: true,
    },
    {
      name: "Website",
      detail: "Twelve templates, designed and built, ready for your team to edit.",
      price: 14000,
      on: true,
    },
    {
      name: "Launch kit",
      detail: "Social, email and store signage for the first six weeks.",
      price: 3200,
      on: false,
    },
  ],
  timeline: [
    { name: "Research", from: 1, to: 2 },
    { name: "Identity", from: 2, to: 5 },
    { name: "Website", from: 5, to: 9 },
    { name: "Launch", from: 9, to: 10 },
  ],
};

export const euro = (n: number) => `€${n.toLocaleString("en-US")}`;
