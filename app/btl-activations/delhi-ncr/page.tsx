import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "btl-activations/delhi-ncr",
    title: "BTL activations in Delhi NCR — campaign area to confirm.",
    eyebrow: "Delhi NCR / planned city page",
    description: "A prepared city page for BTL activation planning in Delhi NCR. OTS service availability in this region must be confirmed before publication or indexing.",
    keyword: "BTL activation Delhi NCR",
    indexable: false,
    introNote: "Draft city page from the proposal roadmap. OTS must confirm service coverage, local execution capacity and target priority before publication; this page is set to noindex.",
    sections: [
        {
            eyebrow: "City page / draft",
            title: "Build a Delhi NCR activation around your audience.",
            copy: "A campaign across Delhi NCR may need different formats and logistics for malls, retail, residential communities, campuses and mobile routes. Start with the people you want to reach, then plan the geography and experience around them.",
            items: ["Define target audiences and priority areas.", "Compare mall, retail, society, campus and roadshow formats.", "Verify permissions, travel and local operations.", "Set campaign measures before field execution."],
        },
        {
            eyebrow: "Availability",
            title: "Confirm the operating area before launch.",
            copy: "This is a prepared SEO content draft, not a claim of an OTS Delhi NCR office or confirmed local network. OTS must confirm coverage and capacity before the page is published as a live service offer.",
        },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/btl-activations/delhi-ncr/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/btl-activations/delhi-ncr/",
    siteName: "OTS Communications",
    type: "website",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
