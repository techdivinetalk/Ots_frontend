import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "about",
    title: "A legacy of brand-building. The agility of day one.",
    eyebrow: "About OTS",
    description: "OTS Communications is an integrated media agency bringing traditional, on-ground and digital thinking together to help brands earn attention.",
    keyword: "OTS Communications",
    stats: [
        { value: "193 YRS", label: "collective experience & team effort" },
        { value: "ONE TEAM", label: "from strategy through execution" },
        { value: "INDIA", label: "built around real-world audiences" },
    ],
    sections: [
        {
            eyebrow: "Our point of view",
            title: "Attention is earned in the real world.",
            copy: "In a market that gives less attention every year, we look for the places, moments and media that matter. OTS combines time-tested expertise with new-age thinking to build plans for today's evolving marketing ecosystem.",
        },
        {
            eyebrow: "How we work",
            title: "One accountable team. Every moving part.",
            copy: "We act as a strategic partner, taking ideas from the first conversation to on-ground execution and measurement. Our work spans traditional media, out-of-home, BTL activations, retail and digital.",
            items: [
                "Start with the business brief and the audience that matters.",
                "Build a connected plan across channels, places and moments.",
                "Deliver with a hands-on team and dependable partners.",
                "Measure what ran and learn what to do next.",
            ],
        },
        {
            eyebrow: "The people behind the plan",
            title: "Experience with a day-one mindset.",
            copy: "OTS Communications (I) Pvt Ltd is led by Founder & CEO James Varghese. Our team brings media experience, operational rigour and a practical understanding of how brands reach people across India.",
        },
        {
            eyebrow: "Clients & recognition",
            title: "A portfolio built on real partnerships.",
            copy: "The Portfolio page lists client names currently shown on the OTS website. Verified awards, dates and campaign-specific permissions can be added when OTS supplies and approves those details.",
            cards: [
                { title: "Client partnerships", copy: "Explore brands OTS has partnered with.", href: "/portfolio/" },
                { title: "Campaign stories", copy: "Case studies require approved briefs, results, media and client permission.", href: "/portfolio/" },
            ],
        },
    ],
    faqs: [
        { question: "What does OTS Communications do?", answer: "OTS Communications is an integrated media agency working across ATL and OTT, out-of-home, BTL activations, visual merchandising and digital." },
        { question: "Who leads OTS Communications?", answer: "The current OTS website identifies James Varghese as Founder & CEO." },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/about/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/about/",
    siteName: "OTS Communications",
    type: "website",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
