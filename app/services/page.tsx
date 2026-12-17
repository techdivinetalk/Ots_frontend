import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "services",
    title: "One connected media plan. Made to move people.",
    eyebrow: "The index",
    description: "Explore OTS integrated marketing services across BTL activations, ATL and OTT, out-of-home, visual merchandising and digital.",
    keyword: "integrated marketing agency Mumbai",
    sections: [
        {
            eyebrow: "01 / Reach",
            title: "ATL / OTT",
            copy: "Television, print, radio and OTT planned around real reach and frequency — from FCT and non-FCT to sponsorships and in-show integrations across 60+ channels and genres.",
            items: ["TV FCT / Non-FCT", "Aston & L-band", "OTT", "Sponsorships", "In-show integration", "Print & radio"],
        },
        {
            eyebrow: "02 / Participation",
            title: "BTL activations",
            copy: "Experiential at scale that earns participation, not just a glance. Mall, RWA, school and college activations, on-ground events, MICE, rural yatras, melas, haat activities and trade marketing.",
            cards: [
                { title: "Mall activations", copy: "Make the mall a memorable brand touchpoint.", href: "/btl-activations/mall-activations/" },
                { title: "Sampling campaigns", copy: "Put products in the hands of the right people.", href: "/btl-activations/sampling/" },
                { title: "Society & RWA", copy: "Build useful conversations where communities live.", href: "/btl-activations/society-activations/" },
            ],
        },
        {
            eyebrow: "03 / Presence",
            title: "Out of home",
            copy: "Billboards, transit media and ambient formats placed where attention is unavoidable — on the street, in transit and at destinations.",
            items: ["Billboards", "Metro, bus, cab & train", "Airport, mall & multiplex ambient media"],
        },
        {
            eyebrow: "04 / At the shelf",
            title: "Visual merchandising",
            copy: "Storefront and in-store branding that turns the last few metres before purchase into working media — with a consistent identity from the street to the shelf.",
            items: ["Storefront branding", "In-store visibility", "Point of sale"],
        },
        {
            eyebrow: "05 / In the feed",
            title: "Digital",
            copy: "Performance, brand and hyper-local targeting planned to work with the rest of the media mix, not against it.",
            items: ["Digital performance", "Brand campaigns", "Hyper-local targeting"],
        },
        {
            eyebrow: "The machinery",
            title: "Real tools behind every plan.",
            copy: "Proprietary tools help ground the plan in data, verify delivery independently and track the competitive environment.",
            cards: [
                { title: "BARC Data", label: "Measure", copy: "Television audience measurement." },
                { title: "IRS Data", label: "Readership", copy: "Census-level readership statistics." },
                { title: "DOOHIT", label: "Ad-tech", copy: "AI ad-tech for OOH and DOOH." },
                { title: "Roadstar", label: "Plan", copy: "OOH reach and frequency planning." },
                { title: "Valudate", label: "Verify", copy: "Independent campaign monitoring." },
                { title: "Time Monitoring", label: "Track", copy: "OOH Adex and competitive intelligence." },
            ],
        },
    ],
    faqs: [
        { question: "What services does OTS Communications offer?", answer: "OTS lists ATL and OTT, BTL activations, out-of-home, visual merchandising and digital services." },
        { question: "Can OTS combine media and BTL activations?", answer: "Yes. OTS plans integrated media and activation work around the campaign objective, audience, geography and confirmed scope." },
        { question: "What BTL activation formats are available?", answer: "The listed formats include mall activations, sampling, retail and in-store promotions, society and RWA activities, college activations, rural campaigns, roadshows, launches and events." },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/services/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/services/",
    siteName: "OTS Communications",
    type: "website",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
