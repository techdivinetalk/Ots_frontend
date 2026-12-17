import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "btl-activations/sampling",
    title: "Product sampling that puts trial in reach.",
    eyebrow: "Sampling campaigns",
    description: "Plan product sampling across stores, events and neighbourhoods with trained teams, defined audiences and clear reporting.",
    keyword: "product sampling agency India",
    sections: [
        {
            eyebrow: "Let people experience it",
            title: "A first-hand introduction to your product.",
            copy: "Sampling can help a new product earn attention and make trial easier. We plan where and how a sample reaches people, based on the product, audience and campaign objective.",
        },
        {
            eyebrow: "Where sampling can happen",
            title: "Meet people in the right context.",
            copy: "Choose the context that best fits your product and audience. Each location is subject to availability, local rules and permissions.",
            items: ["In-store and retail sampling", "Events and public-facing experiences", "Residential and neighbourhood outreach", "Focused campaigns for selected audience groups"],
        },
        {
            eyebrow: "Delivery & reporting",
            title: "Account for every interaction.",
            copy: "A strong plan defines product handling, team training and the way activity is recorded before the campaign begins.",
            items: ["Sampling quantities and distribution plan", "Promoter briefing and product handling", "Daily activity tracking", "Campaign summary and field observations"],
        },
    ],
    faqs: [
        { question: "Where can a product sampling campaign run?", answer: "Sampling can be planned for retail stores, events, selected neighbourhoods or other approved locations that fit the product and audience." },
        { question: "How do you measure a sampling activation?", answer: "Agree the distribution plan and tracking method in advance. Reporting may include samples distributed, eligible interactions, locations covered and field observations." },
        { question: "Can sampling be targeted to a specific audience?", answer: "Yes. Audience, location and format can be selected around the campaign objective, subject to location availability and permissions." },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/btl-activations/sampling/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/btl-activations/sampling/",
    siteName: "OTS Communications",
    type: "website",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
