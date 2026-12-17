import { ContentPage, type SitePage } from "@/components/content-page";
import { createPageMetadata } from "@/lib/site-seo";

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
            copy: "The enquiry form opens a message draft in your email application; it does not submit form data to a website database. Information you choose to email OTS may be used to respond to your enquiry. Do not include sensitive personal information in a general enquiry.",
            items: ["The enquiry form does not store submissions in a website database.", "An email is sent only after you review and send the draft from your email application.", "You may contact james@otscommunications.com to ask about information you have emailed.", "If the website adds analytics or a hosted enquiry service, this privacy information should be updated before those tools are enabled."],
        },
        {
            eyebrow: "Terms of use",
            title: "Using this website.",
            copy: "Website content is provided for general information about OTS Communications and its services. Campaign scope, availability, pricing, permissions and timelines are confirmed separately in writing for each engagement.",
            items: ["Do not copy or reuse site content without permission.", "Service examples are indicative and depend on location, approvals and campaign scope.", "External websites are provided for convenience; OTS does not control their content.", "These terms should be reviewed by OTS before publication."],
        },
    ]
};

export const metadata = createPageMetadata(page);

export default function Page() {
  return <ContentPage page={page} />;
}
