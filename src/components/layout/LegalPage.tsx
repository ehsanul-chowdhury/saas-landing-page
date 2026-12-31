import type { Metadata } from "next";
import type { ReactNode } from "react";
import { isDraft } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { SimpleShell } from "./Shell";

export const legalMetadata = (title: string, description: string, path: string): Metadata =>
  pageMetadata({ title, description, path, noindex: isDraft });

type Props = { title: string; lead: string; children: ReactNode };

export function LegalPage({ title, lead, children }: Props) {
  return (
    <SimpleShell>
      <article className="prose legal">
        <h1>{title}</h1>
        <p className="is-lead">{lead}</p>
        {isDraft && (
          <p className="note">Draft. The parts in [brackets] still need your company details.</p>
        )}
        {children}
      </article>
    </SimpleShell>
  );
}
