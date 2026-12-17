import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "btl-activations/launches-events",
    title: "Product launches and events people remember.",
    eyebrow: "Product launches & events",
    description: "Create a distinctive launch or brand event with experience design, production coordination and considered guest engagement.",
    keyword: "product launch event agency Mumbai",
    sections: [
        {
            eyebrow: "Make the first moment matter",
            title: "Give a new idea a room of its own.",
            copy: "A launch or event is a chance to make a product story tangible. We bring the audience, venue, programme and brand experience together around a clear event objective.",
        },
        {
            eyebrow: "Event formats",
            title: "Built for the audience in the room.",
            copy: "From a focused product reveal to a dealer meet, the event plan is shaped around the people attending and the action you want them to take.",
            items: ["Product and brand launches", "Dealer and partner meets", "Experiential brand events", "Media, customer and stakeholder gatherings"],
        },
        {
            eyebrow: "Event planning",
            title: "Details, rehearsed and ready.",
            copy: "A coordinated plan aligns the run of show, venue, production, brand touchpoints and the people delivering them.",
            items: ["Event concept and programme coordination", "Venue, production and branding", "Guest journey and registration planning", "Show calling and post-event recap"],
        },
    ],
    faqs: [
        { question: "What does a product launch event plan include?", answer: "A launch plan can cover the event concept, venue, programme, production, branding, guest journey, registration and event-day coordination." },
        { question: "Can OTS plan dealer meets and brand events?", answer: "Dealer and partner meets, product launches and experiential brand events are listed as possible event formats; scope and availability are confirmed for each brief." },
        { question: "When should an event brief be shared?", answer: "Share the objective, audience, preferred dates, location, expected attendance and production needs as early as possible so venue and operations can be checked." },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/btl-activations/launches-events/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/btl-activations/launches-events/",
    siteName: "OTS Communications",
    type: "website",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
