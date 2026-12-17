import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "btl-activations/rural-activations",
    title: "Rural activations that travel further.",
    eyebrow: "Rural activations",
    description: "Take your brand closer to rural audiences through haat activities, mobile van campaigns and locally adapted on-ground experiences.",
    keyword: "rural activation agency India",
    sections: [
        {
            eyebrow: "Closer to the audience",
            title: "Local context makes the difference.",
            copy: "Rural campaigns work best when the message, language and format fit the place. We help plan outreach that takes local calendars, routes and audience habits into account.",
        },
        {
            eyebrow: "Rural formats",
            title: "A campaign that can move with the market.",
            copy: "Select formats around the campaign objective, locations and operating conditions.",
            items: ["Haat and mela activations", "Mobile van and route-led outreach", "Product sampling and demonstrations", "Local-language engagement and announcements"],
        },
        {
            eyebrow: "On-ground coordination",
            title: "Plan the route. Prepare the team.",
            copy: "We coordinate the campaign route, local arrangements, field team and activity reporting with the agreed brief and geography.",
            items: ["Geography and route planning", "Local coordination and permissions", "Team, vehicle and production coordination", "Daily updates and campaign wrap-up"],
        },
    ],
    faqs: [
        { question: "What is a rural activation?", answer: "A rural activation is a brand experience planned for rural audiences and local contexts, which may include haats, melas, mobile vans, demonstrations or sampling." },
        { question: "What should a rural campaign plan include?", answer: "Define the geography, route, language, audience, local coordination, permissions, field team and reporting approach before the campaign starts." },
        { question: "Can rural campaigns use local languages?", answer: "Local-language communication can be planned where appropriate, with copy and translations reviewed and approved by the brand." },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/btl-activations/rural-activations/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/btl-activations/rural-activations/",
    siteName: "OTS Communications",
    type: "website",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
