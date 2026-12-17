import { ContentPage, type SitePage } from "@/components/content-page";
import { createPageMetadata } from "@/lib/site-seo";

const page: SitePage = {
    path: "portfolio",
    title: "Good work is better when it travels.",
    eyebrow: "The portfolio",
    description: "A selection of brands OTS Communications has partnered with across integrated media and activation work.",
    keyword: "BTL activation case studies",
    introNote: "Explore brands OTS has partnered with across integrated media and activations. Campaign-specific stories are shared only when the work and client permissions allow.",
    sections: [
        {
            eyebrow: "Brands we've partnered",
            title: "Good company, good work.",
            copy: "Our work spans categories and audiences. We bring a practical media perspective to every brief, from brand visibility to on-ground consumer engagement.",
            cards: [
                { title: "Toshiba", copy: "Client brand" },
                { title: "Carrier", copy: "Client brand" },
                { title: "Emami", copy: "Client brand" },
                { title: "Zomato", copy: "Client brand" },
                { title: "Linen Club", copy: "Client brand" },
                { title: "K-Fintech", copy: "Client brand" },
                { title: "MG Motors", copy: "Client brand" },
                { title: "Apar Industries", copy: "Client brand" },
                { title: "Cinépolis", copy: "Client brand" },
                { title: "Purple", copy: "Client brand" },
                { title: "KL Nirmal", copy: "Client brand" },
                { title: "SS Mobile", copy: "Client brand" },
                { title: "PhysicsWallah", copy: "Client brand" },
                { title: "Mamaearth", copy: "Client brand" },
                { title: "Varni", copy: "Client brand" },
                { title: "Sensodent K", copy: "Client brand" },
            ],
        },
    ],
    faqs: [
        { question: "Can I view OTS campaign case studies?", answer: "This page introduces client partnerships rather than publishing campaign-specific case studies. Campaign details can be shared where the work and client permissions allow." },
        { question: "Are client logos shown on this page?", answer: "Client names are shown as text. Logos and campaign details should only be published with the relevant client permissions." },
    ]
};

export const metadata = createPageMetadata(page);

export default function Page() {
  return <ContentPage page={page} />;
}
