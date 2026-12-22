import type { MetadataRoute } from "next";

import { projects } from "@/data";
import { siteLastModified, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      lastModified: siteLastModified,
      changeFrequency: "monthly",
      priority: 1,
      images: projects.map((project) => `${siteUrl}${project.img}`),
    },
  ];
}
