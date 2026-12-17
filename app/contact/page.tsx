import { ContentPage, type SitePage } from "@/components/content-page";
import { createPageMetadata } from "@/lib/site-seo";

const page: SitePage = {
    path: "contact",
    title: "Brief us on your brand.",
    eyebrow: "Start a conversation",
    description: "Tell OTS Communications what you want your audience to see. Share a few details and start a conversation with our team.",
    keyword: "BTL agency contact Mumbai",
    sections: [
        {
            eyebrow: "Preparing a brief",
            title: "A few details help us start in the right place.",
            copy: "Share what the campaign needs to achieve and what is already decided. If some details are still open, say so; the first conversation can help identify what needs confirming.",
            items: [
                "Campaign objective, product and intended audience.",
                "Target city, venue or neighbourhood, if known.",
                "Preferred timing, duration and expected scale.",
                "Budget range, permissions and reporting needs, if available.",
            ],
        },
    ],
    faqs: [
        { question: "How do I contact OTS Communications?", answer: "Email james@otscommunications.com or use the enquiry form on the Contact page. The static form opens a prepared email draft for you to review and send." },
        { question: "How quickly does OTS respond to an enquiry?", answer: "The current OTS contact page says the team usually replies within one business day." },
        { question: "What should I include in an activation enquiry?", answer: "Share your objective, audience, proposed city or location, dates, scale, budget range and any permissions or reporting requirements that are already known." },
    ]
};

export const metadata = createPageMetadata(page);

export default function Page() {
  return <ContentPage page={page} />;
}
