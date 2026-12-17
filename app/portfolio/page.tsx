import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "portfolio",
    title: "Good work is better when it travels.",
    eyebrow: "The portfolio",
    description: "A selection of brands OTS Communications has partnered with across integrated media and activation work.",
    keyword: "BTL activation case studies",
    introNote: "Client names are listed for portfolio context. The first three BTL case studies need OTS-approved briefs, locations, photos or video, results and client permission before they can be published. No campaign results are invented here.",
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
        { question: "Can I view OTS campaign case studies?", answer: "The page currently lists client brands. The first three BTL case studies require approved briefs, locations, photos or video, results and client permission before publication." },
        { question: "Are client logos shown on this page?", answer: "This static version uses client names as text, not logos. Logo artwork should only be added after OTS confirms permission." },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/portfolio/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/portfolio/",
    siteName: "OTS Communications",
    type: "website",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
