import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "insights/btl-vs-atl",
    title: "BTL vs ATL marketing: what is the difference?",
    eyebrow: "BTL field guide / 02",
    description: "ATL media builds broad awareness; BTL marketing creates more direct, targeted brand experiences. The right mix depends on the audience and campaign goal.",
    keyword: "BTL vs ATL",
    sections: [
        {
            eyebrow: "The short answer",
            title: "ATL reaches broadly. BTL invites a closer interaction.",
            copy: "Above-the-line (ATL) media typically uses channels such as television, print, radio and OTT to reach broad audiences. Below-the-line (BTL) activity is more targeted and experiential, bringing people into direct contact with a brand, product or service.",
        },
        {
            eyebrow: "How to choose",
            title: "Choose by the job the campaign needs to do.",
            copy: "Use broad-reach media when awareness at scale is the priority. Use BTL when the campaign needs trial, participation, local engagement or a direct conversation. Many integrated plans use both, with a consistent message across channels.",
            items: ["Awareness at scale: consider ATL and OOH reach.", "Product trial or interaction: consider sampling and activations.", "Retail action: connect media to in-store visibility and promoters."],
        },
        {
            eyebrow: "Plan the mix",
            title: "Make each channel support the next.",
            copy: "A connected media plan sets the role of each channel, aligns timing and creative, and agrees how the campaign will be evaluated. There is no single mix that is right for every brand.",
        },
    ],
    faqs: [
        { question: "Is BTL better than ATL?", answer: "Neither is universally better. ATL supports broad awareness; BTL supports more direct interaction. Choose based on the campaign objective, audience and budget." },
        { question: "Can a brand use ATL and BTL together?", answer: "Yes. An integrated plan can use ATL to build reach and BTL to create local participation or product trial, with aligned messaging and timing." },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/insights/btl-vs-atl/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/insights/btl-vs-atl/",
    siteName: "OTS Communications",
    type: "article",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
