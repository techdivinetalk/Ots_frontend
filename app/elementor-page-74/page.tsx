import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "elementor-page-74",
    title: "OTS",
    eyebrow: "Existing page",
    description: "OTS Communications.",
    keyword: "OTS Communications",
    indexable: false,
    introNote: "The existing URL is retained. The live page currently contains only the OTS copyright and powered-by footer; confirm the final page content before indexing.",
    sections: [
        {
            title: "OTS © 2025",
            copy: "Powered by OTS.",
        },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/elementor-page-74/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/elementor-page-74/",
    siteName: "OTS Communications",
    type: "website",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
