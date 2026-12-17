import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "btl-activations/bengaluru",
    title: "BTL activations in Bengaluru — campaign area to confirm.",
    eyebrow: "Bengaluru / planned city page",
    description: "A prepared city page for BTL activation planning in Bengaluru. OTS service availability in Bengaluru must be confirmed before publication or indexing.",
    keyword: "BTL agency Bengaluru Bangalore",
    indexable: false,
    introNote: "Draft city page from the proposal roadmap. OTS must confirm service coverage, local execution capacity and target priority before publication; this page is set to noindex.",
    sections: [
        {
            eyebrow: "City page / draft",
            title: "Make a Bengaluru brand experience feel local.",
            copy: "BTL activity in Bengaluru can be planned around retail, mall, campus, residential or event audiences. The right locations and formats depend on campaign goals, timing and confirmed operating coverage.",
            items: ["Choose the audience and campaign action.", "Match the activation format to the location.", "Confirm local permissions and team availability.", "Track participation and agreed campaign outcomes."],
        },
        {
            eyebrow: "Availability",
            title: "Service coverage requires OTS confirmation.",
            copy: "This prepared page does not claim a Bengaluru office, permanent field team or confirmed local capacity. OTS must verify coverage before accepting work or enabling indexing.",
        },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/btl-activations/bengaluru/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/btl-activations/bengaluru/",
    siteName: "OTS Communications",
    type: "website",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
