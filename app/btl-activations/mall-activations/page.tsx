import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "btl-activations/mall-activations",
    title: "Mall activations that make people stop.",
    eyebrow: "Mall activations",
    description: "Create memorable brand experiences in shopping malls with activation formats planned around footfall, audience and venue permissions.",
    keyword: "mall activation agency Mumbai",
    sections: [
        {
            eyebrow: "A high-attention setting",
            title: "Make the visit part of your story.",
            copy: "Mall activations give brands a chance to meet people while they are already exploring, shopping and spending time together. The right format invites participation without getting in the way.",
        },
        {
            eyebrow: "Formats to consider",
            title: "Build a space people want to enter.",
            copy: "The idea and production are shaped to fit the venue, campaign and audience. Final placements are subject to mall availability and approval.",
            items: ["Interactive brand zones and experience kiosks", "Product demonstrations and sampling", "Promotions, contests and lead capture", "Seasonal, family and launch experiences"],
        },
        {
            eyebrow: "How the work comes together",
            title: "Venue-ready from day one.",
            copy: "We align the campaign idea with venue requirements, then coordinate the practical details needed for a smooth on-ground experience.",
            items: ["Venue shortlisting and availability checks", "Concept, layout and production coordination", "Permissions, safety and operating hours", "Staffing, daily checks and campaign wrap-up"],
        },
    ],
    faqs: [
        { question: "What is a mall activation?", answer: "A mall activation is an in-person brand experience in a shopping mall, such as a kiosk, product demonstration, sampling activity or interactive promotion." },
        { question: "How much does a mall activation cost in Mumbai?", answer: "The cost depends on venue and space charges, campaign duration, production, staffing and permissions. OTS should confirm a location-specific scope and quote after reviewing the brief." },
        { question: "Who approves a mall activation?", answer: "The mall or venue operator must approve the location, format, production and operating plan before the activation is confirmed." },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/btl-activations/mall-activations/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/btl-activations/mall-activations/",
    siteName: "OTS Communications",
    type: "website",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
