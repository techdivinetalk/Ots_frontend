import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "insights/measuring-btl-activation",
    title: "How to measure BTL activation ROI.",
    eyebrow: "BTL field guide / 03",
    description: "Measure BTL campaign ROI by defining the desired outcome first, choosing trackable indicators and comparing campaign results with the agreed objective and cost.",
    keyword: "how to measure BTL ROI",
    sections: [
        {
            eyebrow: "The short answer",
            title: "Define the outcome before counting activity.",
            copy: "BTL campaign ROI is assessed by comparing the value of the outcomes achieved with the campaign investment. First agree what value means for the campaign — such as qualified leads, product trials, store visits or sales — then choose a credible way to track it.",
        },
        {
            eyebrow: "Choose campaign measures",
            title: "Track the action the activation was built to create.",
            copy: "A brand awareness event and a lead-generation roadshow need different measures. Use a short set of indicators that field teams can record consistently and that stakeholders can interpret.",
            items: ["Sampling: quantity distributed and eligible interactions.", "Lead generation: consented, qualified leads and follow-up outcomes.", "Retail: store coverage, display compliance or agreed sales indicators.", "Events: attendance, participation and post-event actions."],
        },
        {
            eyebrow: "Report responsibly",
            title: "Separate verified results from estimates.",
            copy: "Agree data sources, counting rules and reporting frequency before launch. Label estimates clearly, document exceptions and use field observations to explain what the numbers do and do not show.",
        },
    ],
    faqs: [
        { question: "How do you calculate ROI for a BTL campaign?", answer: "Compare the value of the agreed outcomes with campaign cost, using a defined measurement method and reliable data source. The outcome and method depend on the campaign objective." },
        { question: "What KPIs can an activation track?", answer: "Possible indicators include participation, samples distributed, qualified leads, visits, retail activity or sales, where the data is available and the measure is agreed in advance." },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/insights/measuring-btl-activation/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/insights/measuring-btl-activation/",
    siteName: "OTS Communications",
    type: "article",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
