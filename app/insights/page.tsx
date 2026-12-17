import { ContentPage, type SitePage } from "@/components/content-page";
import { createPageMetadata } from "@/lib/site-seo";

const page: SitePage = {
    path: "insights",
    title: "Ideas for brands that want to be remembered.",
    eyebrow: "Insights",
    description: "Guides and practical ideas on BTL activations, media planning, customer engagement and campaign measurement.",
    keyword: "BTL guides and FAQs",
    introNote: "Use these practical guides to understand activation formats, compare media roles, plan campaign measures and prepare a clear brief. Every campaign still needs a plan matched to its audience, location and approved scope.",
    sections: [
        {
            eyebrow: "BTL field guides",
            title: "Straight answers for better brand experiences.",
            copy: "Practical, answer-first guides to BTL activation, media planning, campaign measurement and writing a useful activation brief.",
            cards: [
                { title: "What is a BTL activation?", copy: "A quick guide to formats, objectives and how to plan an on-ground brand experience.", href: "/insights/what-is-btl-activation/" },
                { title: "BTL vs ATL: what is the difference?", copy: "How broad-reach media and direct brand experiences can work together.", href: "/insights/btl-vs-atl/" },
                { title: "How do you measure BTL campaign ROI?", copy: "Set campaign outcomes and reporting measures before execution starts.", href: "/insights/measuring-btl-activation/" },
                { title: "How to write a BTL activation brief", copy: "The audience, objective, geography and practical details an agency needs.", href: "/insights/btl-activation-brief/" },
            ],
        },
    ],
    faqs: [
        {
            question: "What topics do the OTS guides cover?",
            answer: "The guides explain BTL activations, ATL and BTL planning, campaign measurement and the information to include in an activation brief.",
        },
        {
            question: "Can a guide replace a campaign plan?",
            answer: "No. A campaign plan should be tailored to its objective, audience, locations, timing, permissions, budget and measurement requirements.",
        },
    ],
};

export const metadata = createPageMetadata(page);

export default function Page() {
  return <ContentPage page={page} />;
}
