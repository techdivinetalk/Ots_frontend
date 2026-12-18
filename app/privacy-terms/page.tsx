import { ContentPage, type SitePage } from "@/components/content-page";
import { createPageMetadata } from "@/lib/site-seo";

const page: SitePage = {
    path: "privacy-terms",
    title: "Privacy Policy & Terms of Use",
    eyebrow: "The essentials",
    description: "Read the privacy information and terms for this OTS Communications website.",
    keyword: "OTS Communications privacy policy",
    sections: [
        {
            eyebrow: "Privacy policy",
            title: "Your information, handled with care.",
            copy: "The enquiry form sends the details you submit to the OTS enquiry API so the team can respond. Do not include sensitive personal information in a general enquiry.",
            items: ["The form sends your name, email, phone, optional company and message to the OTS API.", "OTS may use the details you submit to respond to your enquiry.", "Use the contact details listed on this site to ask about information you have submitted."],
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
