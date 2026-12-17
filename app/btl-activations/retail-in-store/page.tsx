import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "btl-activations/retail-in-store",
    title: "Retail and in-store promotions that move the last few metres.",
    eyebrow: "Retail & in-store promotions",
    description: "Improve brand visibility at the point of choice with promoter deployment, merchandising, point-of-sale displays and in-store promotions.",
    keyword: "in-store promotion agency",
    sections: [
        {
            eyebrow: "At the point of choice",
            title: "Turn shelf attention into brand preference.",
            copy: "Retail is where consideration becomes a decision. A well-executed in-store programme makes the brand easier to notice, understand and choose.",
        },
        {
            eyebrow: "Retail formats",
            title: "Visibility that works from entrance to shelf.",
            copy: "Each programme is tailored to the store format, brand guidelines and retailer requirements.",
            items: ["Promoter and product-demonstration teams", "Merchandising and shelf visibility", "Point-of-sale displays and brand assets", "Retail promotions and sampling"],
        },
        {
            eyebrow: "Field execution",
            title: "Consistent across every store.",
            copy: "Briefing, deployment and field checks help keep execution aligned across locations. Reporting can include agreed activity updates and visibility observations.",
            items: ["Store list and route planning", "Team briefing and deployment coordination", "Visibility and activity checks", "Consolidated campaign reporting"],
        },
    ],
    faqs: [
        { question: "What does an in-store promotion include?", answer: "An in-store programme may include promoters, product demonstrations, merchandising, point-of-sale displays, sampling or a retail promotion." },
        { question: "How is retail execution monitored?", answer: "The store list, visit plan and agreed visibility checks can be set before deployment, then summarised in campaign reporting." },
        { question: "Do retailers need to approve in-store activity?", answer: "Yes. Store and retailer approvals, brand guidelines and operating rules need to be confirmed before execution." },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/btl-activations/retail-in-store/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/btl-activations/retail-in-store/",
    siteName: "OTS Communications",
    type: "website",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
