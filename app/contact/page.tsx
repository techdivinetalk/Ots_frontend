import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "contact",
    title: "Brief us on your brand.",
    eyebrow: "Start a conversation",
    description: "Tell OTS Communications what you want your audience to see. Share a few details and start a conversation with our team.",
    keyword: "BTL agency contact Mumbai",
    sections: [
        {
            eyebrow: "Reach us directly",
            title: "The right conversation starts with a brief.",
            copy: "Tell us what you are planning, where you want to reach people and when you need to be in market. We usually reply within one business day.",
        },
    ],
    faqs: [
        { question: "How do I contact OTS Communications?", answer: "Email james@otscommunications.com or use the enquiry form on the Contact page. The static form opens a prepared email draft for you to review and send." },
        { question: "How quickly does OTS respond to an enquiry?", answer: "The current OTS contact page says the team usually replies within one business day." },
        { question: "What should I include in an activation enquiry?", answer: "Share your objective, audience, proposed city or location, dates, scale, budget range and any permissions or reporting requirements that are already known." },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/contact/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/contact/",
    siteName: "OTS Communications",
    type: "website",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
