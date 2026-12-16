import type { MetadataRoute } from "next";
import { sitePages } from "@/lib/site-content";

const siteUrl = "https://otscommunications.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    ...sitePages
      .filter((page) => page.indexable !== false)
      .map((page) => ({ url: `${siteUrl}/${page.path}/` })),
  ];
}
