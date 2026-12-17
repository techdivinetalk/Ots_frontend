import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "btl-activations",
    title: "BTL activation agency in Mumbai.",
    eyebrow: "Built for participation",
    description: "OTS plans and delivers below-the-line brand activations across malls, retail, societies, campuses, rural markets and events.",
    keyword: "BTL agency in Mumbai",
    stats: [
        { value: "193 YRS", label: "collective experience & team effort" },
        { value: "END-TO-END", label: "planning through execution" },
        { value: "MEASURABLE", label: "activity shaped around your objective" },
    ],
    sections: [
        {
            eyebrow: "What BTL means",
            title: "Make the brand part of the moment.",
            copy: "Below-the-line (BTL) marketing uses direct, targeted experiences to help people engage with a brand. That can mean sampling, a mall experience, a retail promotion, a society activation or a roadshow that takes the brand to its audience.",
        },
        {
            eyebrow: "Activation formats",
            title: "One brief. Many ways to show up.",
            copy: "We shape the format to the audience, location and purpose. Explore the activation types below to find a starting point for your brief.",
            cards: [
                { title: "Mall activations", copy: "Brand experiences, kiosks and promotions in high-footfall destinations.", href: "/btl-activations/mall-activations/" },
                { title: "Sampling campaigns", copy: "Product trials at events, stores and selected neighbourhoods.", href: "/btl-activations/sampling/" },
                { title: "Retail & in-store", copy: "Promoters, merchandising and point-of-sale visibility.", href: "/btl-activations/retail-in-store/" },
                { title: "Society & RWA", copy: "Local experiences designed for residential communities.", href: "/btl-activations/society-activations/" },
                { title: "College activations", copy: "Campus formats, youth engagement and college fests.", href: "/btl-activations/college-activations/" },
                { title: "Rural activations", copy: "Local-language outreach, haats and mobile campaigns.", href: "/btl-activations/rural-activations/" },
                { title: "Roadshows & vans", copy: "Take the campaign on the move with route-led experiences.", href: "/btl-activations/roadshows/" },
                { title: "Launches & events", copy: "Bring a product launch or dealer meet to life.", href: "/btl-activations/launches-events/" },
                { title: "Industries", copy: "Explore campaign ideas for FMCG, auto, BFSI, telecom, real estate and D2C.", href: "/industries/" },
            ],
        },
        {
            eyebrow: "A practical process",
            title: "From first idea to field report.",
            copy: "We bring the moving pieces together around a brief. The scope, permissions, timings and measurement plan are agreed for each campaign before execution.",
            items: ["Understand audience, objectives and geography", "Recommend an activation format and execution plan", "Coordinate locations, teams, logistics and permissions", "Deliver the activation and share agreed reporting"],
        },
    ],
    faqs: [
        { question: "What is a BTL activation?", answer: "A below-the-line activation is a targeted, direct brand experience that encourages a defined audience to participate, try a product or take another agreed action." },
        { question: "What does a BTL activation cost?", answer: "Cost depends on the format, location, campaign duration, production, staffing and permissions. OTS can scope a plan after reviewing the brief and geography." },
        { question: "How is an on-ground campaign measured?", answer: "Measures are agreed against the campaign objective and can include participation, product trials, leads, visits or documented field activity." },
        { question: "Which cities can OTS serve?", answer: "Mumbai is the primary location in this proposal. Availability in Pune, Delhi NCR and Bengaluru needs confirmation with OTS before those locations are promoted." },
        { question: "How do I choose a BTL agency in Mumbai?", answer: "Compare relevant format experience, location planning, permission handling, field-team supervision and reporting. Share your brief with OTS to discuss fit and availability; no agency can guarantee rankings or campaign outcomes." },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/btl-activations/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/btl-activations/",
    siteName: "OTS Communications",
    type: "website",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
