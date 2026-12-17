import { AboutPageContent } from "@/components/about-page-content";
import { absoluteSiteUrl, createPageMetadata, organizationId, websiteId } from "@/lib/site-seo";

export const metadata = createPageMetadata({
  path: "about",
  title: "About Our Media Team",
  description: "Meet OTS Communications founder James Varghese and the team delivering integrated media with the agility of day one.",
  keyword: "About OTS Communications",
  image: {
    url: "/james-varghese.jpg",
    alt: "James Varghese, Founder and CEO of OTS Communications",
  },
});

export default function Page() {
  const pageUrl = absoluteSiteUrl("/about/");
  const breadcrumbId = `${pageUrl}#breadcrumb`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "AboutPage",
                "@id": `${pageUrl}#webpage`,
                name: "About Our Media Team",
                description: "Meet OTS Communications founder James Varghese and the team delivering integrated media with the agility of day one.",
                url: pageUrl,
                inLanguage: "en",
                isPartOf: { "@id": websiteId },
                about: { "@id": organizationId },
                breadcrumb: { "@id": breadcrumbId },
              },
              {
                "@type": "BreadcrumbList",
                "@id": breadcrumbId,
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: absoluteSiteUrl("/") },
                  { "@type": "ListItem", position: 2, name: "About", item: pageUrl },
                ],
              },
            ],
          }).replace(/</g, "\\u003c"),
        }}
      />
      <AboutPageContent />
    </>
  );
}
