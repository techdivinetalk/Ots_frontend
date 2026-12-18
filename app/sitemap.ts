import type { MetadataRoute } from "next";
import { absoluteSiteUrl } from "@/lib/site-seo";

export const dynamic = "force-static";

const pagePaths = [
  "sitemap",
  "about",
  "services",
  "deliverables",
  "portfolio",
  "contact",
  "btl-activations",
  "btl-activations/mall-activations",
  "btl-activations/sampling",
  "btl-activations/retail-in-store",
  "btl-activations/society-activations",
  "btl-activations/college-activations",
  "btl-activations/rural-activations",
  "btl-activations/roadshows",
  "btl-activations/launches-events",
  "industries",
  "privacy-terms",
  "insights",
  "insights/what-is-btl-activation",
  "insights/btl-vs-atl",
  "insights/measuring-btl-activation",
  "insights/btl-activation-brief",
  "blog",
  "blog/planning-a-btl-activation",
  "blog/choosing-the-right-btl-format",
  "blog/btl-campaign-measurement",
  "blog/writing-a-better-activation-brief",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteSiteUrl("/") },
    ...pagePaths.map((path) => ({ url: absoluteSiteUrl(`/${path}/`) })),
  ];
}
