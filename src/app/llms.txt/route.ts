/**
 * GEO: /llms.txt gives AI assistants a plain-text summary of the site
 * (https://llmstxt.org). Built from the same config and content as the pages.
 */
import { publicRoutes } from "@/config/routes";
import { site } from "@/config/site";
import { faq } from "@/content/faq";
import { plans } from "@/content/pricing";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "## Pages",
    "",
    ...publicRoutes.map((r) => `- [${r.title}](${absoluteUrl(r.path)})`),
    "",
    "## Pricing",
    "",
    ...plans.map((p) => `- ${p.name}: ${p.price} ${p.unit}. ${p.line}`),
    "",
    "## FAQ",
    "",
    ...faq.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
    "## Contact",
    "",
    `- Email: ${site.email}`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
