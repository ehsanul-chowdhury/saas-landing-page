import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/effects/SmoothScroll";
import { JsonLd } from "@/components/seo/JsonLd";
import { company, isDraft, site } from "@/config/site";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import "@/styles/index.css";

const inter = localFont({
  src: "../assets/fonts/Inter-Variable.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  ...pageMetadata({ path: "/" }),
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · ${site.tagline}`, template: `%s · ${site.name}` },
  applicationName: site.name,
  keywords: site.keywords,
  authors: [{ name: isDraft ? site.name : company.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  alternates: { canonical: "/", types: { "text/plain": "/llms.txt" } },
};

export const viewport: Viewport = { themeColor: site.themeColor, colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.language} className={inter.variable}>
      <body>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        {children}
        <SmoothScroll />
      </body>
    </html>
  );
}
