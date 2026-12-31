import type { Metadata } from "next";
import { Cta } from "@/components/ui/Cta";
import { MarketingShell } from "@/components/layout/Shell";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <MarketingShell>
      <section className="lost">
        <h1>404</h1>
        <p>There&apos;s nothing at this address. The link may be old, or missing a letter.</p>
        <Cta href="/">Back to the homepage</Cta>
      </section>
    </MarketingShell>
  );
}
