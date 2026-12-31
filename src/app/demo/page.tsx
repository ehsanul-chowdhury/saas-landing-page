import { ProposalView } from "@/components/proposal/ProposalView";
import { JsonLd } from "@/components/seo/JsonLd";
import { demo } from "@/content/proposals";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Live demo",
  description: "Open a sample proposal, switch an option and watch the total change.",
  path: "/demo",
});

export default function Demo() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Live demo", path: "/demo" }])} />
      <ProposalView p={demo} />
    </>
  );
}
