import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "btl-activations/roadshows",
    title: "Roadshows and van campaigns that take the brand on the move.",
    eyebrow: "Roadshows & van campaigns",
    description: "Plan mobile brand experiences with routes, canter or van formats, local coordination and on-ground engagement.",
    keyword: "roadshow agency Mumbai",
    sections: [
        {
            eyebrow: "A moving experience",
            title: "Bring the campaign to the audience.",
            copy: "Roadshows can take a product story through multiple neighbourhoods, markets or cities. A clear route and engaging stop format help each interaction feel intentional.",
        },
        {
            eyebrow: "Campaign formats",
            title: "Build a route around the brief.",
            copy: "From a branded van to an event-ready canter, the format is selected for the audience, route and campaign requirements.",
            items: ["Branded van and mobile display", "Canter and mobile experience units", "Product demonstrations and sampling stops", "City, market and rural route campaigns"],
        },
        {
            eyebrow: "Route to report",
            title: "Every stop has a purpose.",
            copy: "We coordinate the route and operating plan in advance, with local permissions and event-day execution checks built into the schedule.",
            items: ["Route, venue and stop planning", "Vehicle branding and production coordination", "Permissions and local logistics", "Daily route updates and activity reporting"],
        },
    ],
    faqs: [
        { question: "What is a brand roadshow?", answer: "A brand roadshow is a mobile campaign that takes an experience, display or product demonstration through a planned route and approved stops." },
        { question: "Do roadshows need route permissions?", answer: "Route, parking, venue and local permissions depend on the locations and activity. They must be checked and approved before the route is confirmed." },
        { question: "What can a roadshow van or canter include?", answer: "Depending on the brief and vehicle, it may include brand graphics, a display area, product demonstration or sampling, subject to safety and local approvals." },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/btl-activations/roadshows/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/btl-activations/roadshows/",
    siteName: "OTS Communications",
    type: "website",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
