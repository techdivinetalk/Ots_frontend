import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "btl-activations/society-activations",
    title: "Society activations built around local communities.",
    eyebrow: "Society & RWA activations",
    description: "Connect with residents through thoughtful residential society and RWA brand experiences, planned with community and permission requirements in mind.",
    keyword: "society activation agency Mumbai",
    sections: [
        {
            eyebrow: "Close to home",
            title: "Bring a useful brand moment to the neighbourhood.",
            copy: "Residential communities can be a meaningful setting for brands to meet families and local audiences. A good society activation respects the space and gives residents a reason to take part.",
        },
        {
            eyebrow: "Formats",
            title: "Designed for the way communities gather.",
            copy: "The experience can be adapted to a festival, weekend or campaign moment, subject to the community's rules and approvals.",
            items: ["Resident engagement and experience zones", "Product demonstrations and sampling", "Festival and family activities", "Branding in approved common areas"],
        },
        {
            eyebrow: "Planning responsibly",
            title: "Community-first, permission-led.",
            copy: "We coordinate with the relevant society or RWA representatives on timing, location, operating requirements and the resident experience before a campaign is confirmed.",
            items: ["Society outreach and approval coordination", "Location, access and activity planning", "On-site team briefing and supervision", "Activity recap and campaign learnings"],
        },
    ],
    faqs: [
        { question: "What is a society or RWA activation?", answer: "It is a brand activity planned for a residential community, such as a resident experience, product demonstration, sampling or approved common-area presence." },
        { question: "Are permissions needed for a society activation?", answer: "Yes. The relevant society or RWA representatives must approve the activity, timing, location, access and operating requirements before it is confirmed." },
        { question: "How do you make a residential activation respectful?", answer: "Plan around community rules, minimise disruption, brief the team and give residents a clear, voluntary way to participate." },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/btl-activations/society-activations/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/btl-activations/society-activations/",
    siteName: "OTS Communications",
    type: "website",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
