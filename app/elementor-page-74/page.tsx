import { ContentPage, type SitePage } from "@/components/content-page";
import { createPageMetadata } from "@/lib/site-seo";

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

export const metadata = createPageMetadata(page);

export default function Page() {
  return <ContentPage page={page} />;
}
