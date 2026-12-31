import { LegalPage, legalMetadata } from "@/components/layout/LegalPage";
import { company, site } from "@/config/site";

export const metadata = legalMetadata(
  "Privacy policy",
  `What ${site.name} collects, why, and what you can do about it.`,
  "/privacy",
);

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy policy"
      lead={`What ${site.name} collects, why, and what you can do about it. Last updated ${company.updated}.`}
    >
      <h2>Controller</h2>
      <p>
        {company.name}, {company.address}. Write to{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> about anything on this page.
      </p>
      <h2>What this website collects</h2>
      <ul>
        <li>Your email address, if you leave it in one of the forms, and which form you used.</li>
        <li>Server logs our host needs to run and protect the site.</li>
      </ul>
      <p>The site sets no cookies of its own and has no analytics.</p>
      <h2>Why we&apos;re allowed to</h2>
      <p>
        We email you because you asked us to, and you can withdraw that at any time. We keep server
        logs because running a secure site is in our legitimate interest.
      </p>
      <h2>Who else processes it</h2>
      <ul>
        <li>[Hosting provider]: delivers the site.</li>
        <li>[Email provider]: stores your address and sends our emails.</li>
      </ul>
      <h2>How long we keep it</h2>
      <p>
        Your email address stays until you unsubscribe or ask us to delete it. Server logs are kept
        for [number] days.
      </p>
      <h2>Your rights</h2>
      <p>
        You can ask to see, correct, move or delete your data, and object to how we use it. You can
        also complain to your local data protection authority.
      </p>
    </LegalPage>
  );
}
