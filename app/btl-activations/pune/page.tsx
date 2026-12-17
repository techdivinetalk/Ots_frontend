import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "btl-activations/pune",
    title: "BTL activations in Pune — campaign area to confirm.",
    eyebrow: "Pune / Mumbai region",
    description: "A prepared city page for BTL activation planning in Pune. OTS service availability in Pune must be confirmed before this page is made public or indexed.",
    keyword: "BTL agency Pune",
    indexable: false,
    introNote: "Draft city page from the proposal roadmap. OTS must confirm service coverage, local execution capacity and target priority before publication; this page is set to noindex.",
    sections: [
        {
            eyebrow: "City page / draft",
            title: "Plan the right activation for Pune.",
            copy: "BTL activation planning in Pune can include mall experiences, product sampling, retail promotions, society programmes and roadshows. The appropriate format depends on the target audience, locations, permissions and the campaign brief.",
            items: ["Confirm the audience, objective and geography.", "Shortlist suitable venues or neighbourhoods.", "Check local availability, permissions and execution requirements.", "Agree the measurement and reporting plan before launch."],
        },
        {
            eyebrow: "Availability",
            title: "Coverage is confirmed brief by brief.",
            copy: "This draft does not claim that OTS has a Pune office, permanent team or confirmed venue network. Availability and local delivery partners must be verified by OTS before a campaign is accepted.",
        },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/btl-activations/pune/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/btl-activations/pune/",
    siteName: "OTS Communications",
    type: "website",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
