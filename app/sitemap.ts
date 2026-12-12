import type { MetadataRoute } from "next";

import { PROJECTS } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";

/**
 * No `lastModified`: the pages don't track when they changed, and stamping
 * every URL with the build time on each deploy teaches Google to ignore the
 * field. Add real dates here if projects ever get an `updated` field.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/hire`,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/more-work`,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/playtime`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    ...PROJECTS.map((project) => ({
      url: `${SITE_URL}/projects/${project.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
