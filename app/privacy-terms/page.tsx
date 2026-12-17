import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "privacy-terms",
    title: "Privacy policy & terms of use.",
    eyebrow: "The essentials",
    description: "Read the privacy information and terms for this OTS Communications website.",
    keyword: "OTS Communications privacy policy",
    sections: [
        {
            eyebrow: "Privacy policy",
            title: "Your information, handled with care.",
            copy: "This preview is a static company website. Its enquiry form opens a message in your email application; it does not submit form data to a website database. Information you choose to email OTS may be used to respond to your enquiry. Do not include sensitive personal information in a general enquiry.",
            items: ["The current static form does not store submissions on this website.", "Emails are sent only after you review and send the draft from your email application.", "You may contact james@otscommunications.com to ask about information you have emailed.", "OTS should approve a final privacy policy before adding analytics, tracking or a hosted enquiry service."],
        },
        {
            eyebrow: "Terms of use",
            title: "Using this website.",
            copy: "Website content is provided for general information about OTS Communications and its services. Campaign scope, availability, pricing, permissions and timelines are confirmed separately in writing for each engagement.",
            items: ["Do not copy or reuse site content without permission.", "Service examples are indicative and depend on location, approvals and campaign scope.", "External websites are provided for convenience; OTS does not control their content.", "These terms should be reviewed by OTS before publication."],
        },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/privacy-terms/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/privacy-terms/",
    siteName: "OTS Communications",
    type: "website",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
