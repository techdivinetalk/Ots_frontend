import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "btl-activations/college-activations",
    title: "College activations for a generation that participates.",
    eyebrow: "College activations",
    description: "Reach campus audiences with relevant brand experiences, college fest partnerships and youth-focused sampling and engagement.",
    keyword: "college activation agency",
    sections: [
        {
            eyebrow: "Earn student attention",
            title: "Show up with something worth joining.",
            copy: "Campus audiences respond to experiences that feel relevant, social and easy to participate in. Start with the student and build the activation around their campus life.",
        },
        {
            eyebrow: "Campus formats",
            title: "From a fest moment to a campus tour.",
            copy: "The format, timing and scale are planned around the institution's calendar, audience and permissions.",
            items: ["College fest and event partnerships", "Interactive campus experience zones", "Product sampling and demonstrations", "Student engagement and opt-in lead capture"],
        },
        {
            eyebrow: "Responsible execution",
            title: "Respect the campus. Make the moment count.",
            copy: "We coordinate with organisers and campus authorities so the activity, brand presence and student participation align with the venue rules.",
            items: ["Campus and event shortlisting", "Organiser outreach and permission coordination", "Team briefing and event-day supervision", "Post-activation summary"],
        },
    ],
    faqs: [
        { question: "What types of college activations can brands run?", answer: "Formats can include college-fest partnerships, campus experience zones, product sampling, demonstrations and student engagement, subject to campus approval." },
        { question: "Do colleges need to approve brand activations?", answer: "Yes. The institution or event organiser must confirm the activity, dates, locations and any requirements before a campaign is booked." },
        { question: "How should a brand engage students on campus?", answer: "Use a relevant, opt-in experience with a clear value for students and follow the campus rules for promotion and data collection." },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/btl-activations/college-activations/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/btl-activations/college-activations/",
    siteName: "OTS Communications",
    type: "website",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
