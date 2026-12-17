import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "insights",
    title: "Ideas for brands that want to be remembered.",
    eyebrow: "Insights",
    description: "Guides and practical ideas on BTL activations, media planning, customer engagement and campaign measurement.",
    keyword: "BTL guides and FAQs",
    introNote: "These answer-first guides are static starter content. OTS should review and approve each article before publishing; monthly updates can be added as part of the content programme.",
    sections: [
        {
            eyebrow: "BTL field guides",
            title: "Straight answers for better brand experiences.",
            copy: "Practical, answer-first guides to BTL activation, media planning, campaign measurement and writing a useful activation brief.",
            cards: [
                { title: "What is a BTL activation?", copy: "A quick guide to formats, objectives and how to plan an on-ground brand experience.", href: "/insights/what-is-btl-activation/" },
                { title: "BTL vs ATL: what is the difference?", copy: "How broad-reach media and direct brand experiences can work together.", href: "/insights/btl-vs-atl/" },
                { title: "How do you measure BTL campaign ROI?", copy: "Set campaign outcomes and reporting measures before execution starts.", href: "/insights/measuring-btl-activation/" },
                { title: "How to write a BTL activation brief", copy: "The audience, objective, geography and practical details an agency needs.", href: "/insights/btl-activation-brief/" },
            ],
        },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/insights/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/insights/",
    siteName: "OTS Communications",
    type: "website",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
