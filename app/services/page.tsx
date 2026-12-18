import { ContentPage, type SitePage } from "@/components/content-page";
import { createPageMetadata } from "@/lib/site-seo";

const page: SitePage = {
    path: "services",
    title: "Integrated Media & Marketing Services",
    eyebrow: "The index",
    description: "Explore OTS integrated marketing services across BTL activations, ATL and OTT, out-of-home, visual merchandising and digital.",
    keyword: "integrated marketing agency Mumbai",
    sections: [
        {
            eyebrow: "The index",
            title: "Our services",
            copy: "Explore integrated media and activation services shaped around your audience, objective and campaign brief.",
        },
        {
            eyebrow: "On the ground",
            title: "BTL activation formats",
            copy: "Experiential campaigns designed to earn participation. Choose a format to explore its planning considerations and delivery approach.",
            cards: [
                { title: "Mall activations", copy: "Make the mall a memorable brand touchpoint.", href: "/btl-activations/mall-activations/" },
                { title: "Sampling campaigns", copy: "Put products in the hands of the right people.", href: "/btl-activations/sampling/" },
                { title: "Society & RWA", copy: "Build useful conversations where communities live.", href: "/btl-activations/society-activations/" },
                { title: "Retail & in-store", copy: "Create useful product and brand experiences at the point of sale.", href: "/btl-activations/retail-in-store/" },
                { title: "College activations", copy: "Reach student audiences through relevant on-campus activity.", href: "/btl-activations/college-activations/" },
                { title: "Rural activations", copy: "Plan route-based outreach around local audiences and logistics.", href: "/btl-activations/rural-activations/" },
                { title: "Roadshows & vans", copy: "Take a campaign to selected neighbourhoods and markets.", href: "/btl-activations/roadshows/" },
                { title: "Launches & events", copy: "Build memorable experiences around a launch or event.", href: "/btl-activations/launches-events/" },
            ],
        },
        {
            eyebrow: "The machinery",
            title: "Tools and data sources",
            copy: "See the tools and data sources used to inform planning, monitoring and campaign decisions.",
        },
    ],
    faqs: [
        { question: "What services does OTS Communications offer?", answer: "OTS lists ATL and OTT, BTL activations, out-of-home, visual merchandising and digital services." },
        { question: "Can OTS combine media and BTL activations?", answer: "Yes. OTS plans integrated media and activation work around the campaign objective, audience, geography and confirmed scope." },
        { question: "What BTL activation formats are available?", answer: "The listed formats include mall activations, sampling, retail and in-store promotions, society and RWA activities, college activations, rural campaigns, roadshows, launches and events." },
    ]
};

export const metadata = createPageMetadata(page);

export default function Page() {
  return <ContentPage page={page} />;
}
