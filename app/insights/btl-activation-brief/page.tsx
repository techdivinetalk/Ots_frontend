import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "insights/btl-activation-brief",
    title: "How to write a BTL activation brief.",
    eyebrow: "BTL field guide / 04",
    description: "A useful BTL activation brief states the objective, audience, product, geography, timing, budget range, approvals and how success will be measured.",
    keyword: "BTL activation brief",
    sections: [
        {
            eyebrow: "The short answer",
            title: "Give the agency enough context to plan the right experience.",
            copy: "A strong BTL brief explains what the brand wants to achieve, who it wants to reach, where and when the activation should run, and what constraints the team must work within.",
        },
        {
            eyebrow: "What to include",
            title: "The details that make a plan practical.",
            copy: "Include the information below where it is available. If a detail is not decided, mark it as open rather than guessing.",
            items: ["Campaign objective, audience and key message.", "Product details, brand guidelines and creative references.", "Target cities, venues, dates and expected scale.", "Budget range, approvals, permissions and operational constraints.", "Success measures, reporting needs and client permissions for case studies."],
        },
        {
            eyebrow: "Before launch",
            title: "Agree the plan, measures and responsibilities.",
            copy: "Confirm the format, locations, deliverables, costs, approvals, data handling and reporting in writing before execution. This gives the brand and activation team a shared definition of the work.",
        },
    ],
    faqs: [
        { question: "What information should be in an activation brief?", answer: "Include the objective, audience, product, key message, geography, dates, expected scale, budget range, approvals, constraints and reporting requirements." },
        { question: "Can I send a brief if some details are not final?", answer: "Yes. Mark undecided items clearly so the agency can identify assumptions and confirm them before costing or execution." },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/insights/btl-activation-brief/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/insights/btl-activation-brief/",
    siteName: "OTS Communications",
    type: "article",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
