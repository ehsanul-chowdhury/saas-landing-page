import type { MetadataRoute } from "next";
import { isDraft } from "./site";

type Route = {
  path: string;
  /** Short label for breadcrumbs and llms.txt. */
  title: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  priority: number;
  /** Leave out of the sitemap and llms.txt. */
  hidden?: boolean;
};

/** Every public page. The sitemap and llms.txt are built from this list. */
export const routes: Route[] = [
  { path: "/", title: "Home", changeFrequency: "weekly", priority: 1 },
  { path: "/demo", title: "Live demo", changeFrequency: "monthly", priority: 0.8 },
  { path: "/signup", title: "Sign up", changeFrequency: "yearly", priority: 0.5 },
  {
    path: "/privacy",
    title: "Privacy policy",
    changeFrequency: "yearly",
    priority: 0.2,
    hidden: isDraft,
  },
  { path: "/terms", title: "Terms", changeFrequency: "yearly", priority: 0.2, hidden: isDraft },
];

export const publicRoutes = routes.filter((r) => !r.hidden);
