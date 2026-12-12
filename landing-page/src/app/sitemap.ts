import type { MetadataRoute } from "next";
import { SITE_LINKS } from "@/lib/content";
import { RELEASE_DATE } from "@/lib/schema";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(RELEASE_DATE);
  return [
    {
      url: SITE_LINKS.homepage,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_LINKS.homepage}/compare`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];
}
