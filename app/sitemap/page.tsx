import Link from "next/link";
import { absoluteSiteUrl, createPageMetadata, organizationId, websiteId } from "@/lib/site-seo";

const mainPages = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about/" },
  { title: "Services", href: "/services/" },
  { title: "Deliverables", href: "/deliverables/" },
  { title: "Portfolio", href: "/portfolio/" },
  { title: "Contact", href: "/contact/" },
  { title: "BTL activations", href: "/btl-activations/" },
  { title: "Industries", href: "/industries/" },
  { title: "Privacy & terms", href: "/privacy-terms/" },
];

const activationPages = [
  { title: "Mall activations", href: "/btl-activations/mall-activations/" },
  { title: "Sampling campaigns", href: "/btl-activations/sampling/" },
  { title: "Retail & in-store promotions", href: "/btl-activations/retail-in-store/" },
  { title: "Society & RWA activations", href: "/btl-activations/society-activations/" },
  { title: "College activations", href: "/btl-activations/college-activations/" },
  { title: "Rural activations", href: "/btl-activations/rural-activations/" },
  { title: "Roadshows & van campaigns", href: "/btl-activations/roadshows/" },
  { title: "Product launches & events", href: "/btl-activations/launches-events/" },
];

const insightPages = [
  { title: "Insights", href: "/insights/" },
  { title: "What is BTL activation?", href: "/insights/what-is-btl-activation/" },
  { title: "BTL vs ATL", href: "/insights/btl-vs-atl/" },
  { title: "Measuring BTL activation", href: "/insights/measuring-btl-activation/" },
  { title: "BTL activation brief", href: "/insights/btl-activation-brief/" },
];

const blogPages = [
  { title: "Blog", href: "/blog/" },
  { title: "Planning a BTL activation", href: "/blog/planning-a-btl-activation/" },
  { title: "Choosing the right BTL format", href: "/blog/choosing-the-right-btl-format/" },
  { title: "BTL campaign measurement", href: "/blog/btl-campaign-measurement/" },
  { title: "Writing a better activation brief", href: "/blog/writing-a-better-activation-brief/" },
];

export const metadata = createPageMetadata({
  path: "sitemap",
  title: "Page index",
  description: "Browse every public page on the OTS Communications website.",
  keyword: "OTS Communications sitemap",
});

export default function Page() {
  const pageUrl = absoluteSiteUrl("/sitemap/");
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
                "@type": "CollectionPage",
                "@id": `${pageUrl}#webpage`,
                name: "Page index",
                description: "Browse every public page on the OTS Communications website.",
                url: pageUrl,
                inLanguage: "en",
                isPartOf: { "@id": websiteId },
                about: { "@id": organizationId },
                breadcrumb: { "@id": breadcrumbId },
                hasPart: [...mainPages, ...activationPages, ...insightPages, ...blogPages].map((item) => ({
                  "@type": "WebPage",
                  name: item.title,
                  url: absoluteSiteUrl(item.href),
                })),
              },
              {
                "@type": "BreadcrumbList",
                "@id": breadcrumbId,
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: absoluteSiteUrl("/") },
                  { "@type": "ListItem", position: 2, name: "Page index", item: pageUrl },
                ],
              },
            ],
          }).replace(/</g, "\\u003c"),
        }}
      />
      <section className="inner-hero">
        <div className="content-wrap inner-hero-inner">
          <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>Page index</span></div>
          <p className="eyebrow"><span className="eyebrow-dot" /> Website directory</p>
          <h1>Every public page.</h1>
          <p className="inner-hero-description">A clear index of the OTS Communications website.</p>
          <span className="inner-hero-index">OTS / SITEMAP</span>
        </div>
        <div className="inner-hero-art" aria-hidden="true"><div /><span>OTS</span></div>
      </section>

      <section className="content-wrap sitemap-page">
        {[
          { title: "Main pages", items: mainPages },
          { title: "Activation pages", items: activationPages },
          { title: "Insights", items: insightPages },
          { title: "Blog", items: blogPages },
        ].map((group, groupIndex) => (
          <div className="sitemap-group" key={group.title}>
            <div className="sitemap-group-heading">
              <span>{String(groupIndex + 1).padStart(2, "0")}</span>
              <h2>{group.title}</h2>
            </div>
            <div className="content-card-grid sitemap-grid">
              {group.items.map((item) => (
                <Link className="content-card sitemap-card" href={item.href} key={item.href}>
                  <h3>{item.title}</h3>
                  <p>{item.href}</p>
                  <span className="content-card-arrow" aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
