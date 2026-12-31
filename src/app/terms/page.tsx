import { LegalPage, legalMetadata } from "@/components/layout/LegalPage";
import { company, site } from "@/config/site";

export const metadata = legalMetadata("Terms", `The rules for using ${site.name}.`, "/terms");

export default function Terms() {
  return (
    <LegalPage
      title="Terms"
      lead={`The rules for using ${site.name}. Last updated ${company.updated}.`}
    >
      <h2>Who you&apos;re dealing with</h2>
      <p>
        {company.name}, {company.address}.
      </p>
      <h2>What you get</h2>
      <p>
        You can build proposals for free. Publishing one costs the price shown at checkout, once.
      </p>
      <h2>Your content</h2>
      <p>
        What you put in stays yours. You let us store and show it so the service can work, and you
        confirm you have the rights to use it.
      </p>
      <h2>Refunds</h2>
      <p>
        Email <a href={`mailto:${site.email}`}>{site.email}</a> within 14 days of paying and you get
        a full refund, published or not.
      </p>
      <h2>Proposals and signatures</h2>
      <p>
        An agreement signed on a page is between you and your client. We&apos;re not a party to it
        and don&apos;t check its terms.
      </p>
      <h2>What isn&apos;t allowed</h2>
      <p>
        Nothing illegal, nothing that pretends to be someone else, and nothing that tries to break
        the service.
      </p>
      <h2>Liability</h2>
      <p>[Liability clause for your jurisdiction.]</p>
      <h2>Law</h2>
      <p>The law of {company.law} applies.</p>
    </LegalPage>
  );
}
