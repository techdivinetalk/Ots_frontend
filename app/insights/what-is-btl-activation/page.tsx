import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "insights/what-is-btl-activation",
    title: "What is a BTL activation? A practical guide for brands.",
    eyebrow: "BTL field guide / 01",
    description: "A BTL activation is a targeted brand experience that encourages a defined audience to participate, try a product or take an agreed action.",
    keyword: "what is BTL activation",
    sections: [
        {
            eyebrow: "The short answer",
            title: "BTL turns a brand message into a direct experience.",
            copy: "Below-the-line (BTL) marketing uses focused, interactive experiences to connect a brand with a specific audience. Examples include sampling, mall activations, in-store promotions, campus events, society programmes and roadshows.",
        },
        {
            eyebrow: "Choosing a format",
            title: "Start with the audience and the action.",
            copy: "The format should fit the product, audience, location and campaign objective. Sampling can encourage trial; a mall experience can invite participation; retail programmes can support visibility near the point of choice.",
            items: ["Define one primary audience and objective.", "Select a context where participation feels relevant.", "Check venue access, permissions, staffing and product logistics."],
        },
        {
            eyebrow: "Measurement",
            title: "Decide what success means before launch.",
            copy: "Depending on the campaign, teams may track qualified interactions, samples distributed, event participation, opt-in leads, store activity or another agreed measure. The method should be practical, consistent and appropriate to the objective.",
        },
    ],
    faqs: [
        { question: "What is the main purpose of BTL marketing?", answer: "BTL marketing creates direct, targeted interaction with a defined audience to support outcomes such as product trial, participation, leads or retail activity." },
        { question: "Is sampling a BTL activation?", answer: "Yes. Product sampling is a common BTL format when it is planned around a defined audience, approved locations and a clear way to track distribution." },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/insights/what-is-btl-activation/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/insights/what-is-btl-activation/",
    siteName: "OTS Communications",
    type: "article",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
