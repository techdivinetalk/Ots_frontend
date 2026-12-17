import type { Metadata } from "next";
import { ContentPage, type SitePage } from "@/components/content-page";

const page: SitePage = {
    path: "industries",
    title: "Media and activations made for your industry.",
    eyebrow: "Industries we activate for",
    description: "Explore how OTS can help FMCG, automotive, BFSI, telecom, real estate and D2C brands reach people through integrated media and BTL activations.",
    keyword: "FMCG activation agency",
    sections: [
        {
            eyebrow: "FMCG",
            title: "Make trial and discovery easier.",
            copy: "Sampling, retail promotions and local experiences can put an FMCG product in context and help people discover what makes it different.",
            items: ["Product sampling and demonstrations", "Retail visibility and promoter programmes", "Society, mall and event experiences"],
        },
        {
            eyebrow: "Automotive",
            title: "Take the showroom experience beyond the showroom.",
            copy: "Connect vehicle launches and dealer activity to local audiences with display experiences, roadshows and community touchpoints.",
            items: ["Showroom and dealer activations", "Roadshows and mobile displays", "Launch events and local outreach"],
        },
        {
            eyebrow: "BFSI",
            title: "Make financial services easier to understand.",
            copy: "A clear, permission-led consumer experience can help people understand a financial product, ask questions and choose whether to take the next step. Any data capture should follow the brand's approved process.",
            items: ["Consumer engagement activations", "Retail and promoter support", "Local awareness and lead generation"],
        },
        {
            eyebrow: "Telecom",
            title: "Put service benefits into a real-world context.",
            copy: "Retail engagement and local campaigns can help audiences discover service options, understand key benefits and find a clear route to follow up.",
            items: ["Retail and promoter programmes", "Local awareness and product demonstrations", "Audience interaction and approved lead capture"],
        },
        {
            eyebrow: "Real estate",
            title: "Bring a project closer to its audience.",
            copy: "A site experience, neighbourhood roadshow or mall presence can introduce a real-estate project to people who are exploring relevant locations and communities.",
            items: ["Site and project activations", "Mall and society experiences", "Roadshows and local outreach"],
        },
        {
            eyebrow: "D2C",
            title: "Meet people where the decision happens.",
            copy: "For direct-to-consumer brands, sampling, retail and experiential activity can connect online discovery with a first-hand product interaction.",
            items: ["Product sampling and demonstrations", "Mall, society and event experiences", "Retail presence and product launches"],
        },
    ],
    faqs: [
        { question: "Which industries does OTS work with?", answer: "The proposal identifies FMCG, automotive, BFSI, telecom, real estate and D2C as sectors for the OTS industry page." },
        { question: "Does OTS offer separate industry activation plans?", answer: "The activation format can be adapted to a sector and campaign objective. Separate industry pages are planned for the top two sectors after enquiry data is reviewed." },
        { question: "Can a campaign include more than one industry or audience?", answer: "Yes. The audience and campaign scope can be planned around the brand's brief, with formats and measures agreed before execution." },
    ]
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  keywords: [page.keyword, "OTS Communications", "India"],
  alternates: { canonical: "/industries/" },
  robots: page.indexable === false ? { index: false, follow: true } : undefined,
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/industries/",
    siteName: "OTS Communications",
    type: "website",
  },
};

export default function Page() {
  return <ContentPage page={page} />;
}
