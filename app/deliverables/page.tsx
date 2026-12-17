import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "deliverables",
    title: "From first brief to real-world delivery.",
    eyebrow: "What we deliver",
    description: "A connected set of media and activation deliverables, built around clear briefs, dependable execution and measurable outcomes.",
    keyword: "BTL activation deliverables",
    sections: [
        {
            eyebrow: "Maximum visibility. Measurable impact.",
            title: "Put your brand in the right places.",
            copy: "With OTS Communications, your brand can build high frequency and wide reach — helping your message land in the right places and at the right time. Plans are shaped around the brief, audience and available inventory.",
            items: ["Brief understanding and audience planning", "Channel, format and location recommendations", "Media planning across ATL, OOH, BTL, retail and digital", "Creative and activation format coordination"],
        },
        {
            eyebrow: "Not just billboards",
            title: "Every street. Every screen.",
            copy: "Billboards, transit ads, high-footfall zones, mall branding, petrol pumps and everyday touchpoints can bring a brand into the places its audience moves through. BTL campaigns add participation and direct brand experiences.",
            cards: [
                { title: "Mall activations", copy: "Venue-led brand experiences and promotions.", href: "/btl-activations/mall-activations/" },
                { title: "Retail & in-store", copy: "Promoters, merchandising and point-of-sale visibility.", href: "/btl-activations/retail-in-store/" },
                { title: "Roadshows", copy: "Mobile campaigns built around approved routes.", href: "/btl-activations/roadshows/" },
                { title: "Sampling", copy: "Product trial at stores, events and neighbourhoods.", href: "/btl-activations/sampling/" },
            ],
        },
        {
            eyebrow: "Transparent tracking & reporting",
            title: "Proof, reporting and campaign learnings.",
            copy: "Monitoring and reporting are planned for the campaign. The exact measures and evidence are agreed in advance and may include competitive tracking, work-completion reports, real-time updates and campaign impact measurement.",
            items: ["Competitive tracking reports", "Work completion reports", "On-time performance updates", "Campaign impact measurement", "Field observations and next-step recommendations"],
        },
    ],
    faqs: [
        { question: "What is included in a BTL activation plan?", answer: "A plan can include audience and format recommendations, location coordination, permissions, field teams, production, execution updates and reporting, depending on the agreed brief." },
        { question: "Does every campaign include the same reporting?", answer: "No. Measures and evidence are agreed for each campaign based on its objective, data availability and approved scope." },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/deliverables/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/deliverables/",
    siteName: "OTS Communications",
    type: "website",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
