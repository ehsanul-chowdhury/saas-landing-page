import { DitherField } from "@/components/effects/DitherField";
import { Hero } from "@/components/home/Hero";
import { Showcase } from "@/components/home/Showcase";
import { Make } from "@/components/home/Make";
import { Bento } from "@/components/home/Bento";
import { Walkthrough } from "@/components/home/Walkthrough";
import { Ask } from "@/components/home/Ask";
import { Pricing } from "@/components/home/Pricing";
import { Faq } from "@/components/home/Faq";
import { Close } from "@/components/home/Close";
import { MarketingShell } from "@/components/layout/Shell";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema, softwareSchema } from "@/lib/schema";

export default function Page() {
  return (
    <MarketingShell
      before={
        <div className="top-glow" aria-hidden="true">
          <DitherField bias={0.45} contrast={1} wide />
        </div>
      }
    >
      <JsonLd data={[softwareSchema(), faqSchema()]} />
      <Hero />
      <Showcase />
      <Make />
      <Bento />
      <Walkthrough />
      <Ask />
      <Pricing />
      <Faq />
      <Close />
    </MarketingShell>
  );
}
