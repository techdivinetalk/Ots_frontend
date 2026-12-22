import type { Metadata } from "next";
import Link from "next/link";
import { BlogListing } from "@/components/blog-listing";
import { absoluteSiteUrl, organizationId, websiteId } from "@/lib/site-seo";

export const metadata: Metadata = {
  title: "BTL Marketing Blog",
  description: "Practical articles on BTL activations, campaign planning, measurement and brand experience.",
  alternates: { canonical: "/blog/" },
};

export default function BlogListingPage() {
  const pageUrl = absoluteSiteUrl("/blog/");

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
                name: "OTS Communications Blog",
                description: "Practical articles on BTL activations, campaign planning, measurement and brand experience.",
                url: pageUrl,
                isPartOf: { "@id": websiteId },
                about: { "@id": organizationId },
              },
              {
                "@type": "Blog",
                "@id": `${pageUrl}#blog`,
                name: "OTS Communications Blog",
                publisher: { "@id": organizationId },
              },
            ],
          }).replace(/</g, "\\u003c"),
        }}
      />
      <section className="inner-hero">
        <div className="content-wrap inner-hero-inner">
          <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>Blog</span></div>
          <p className="eyebrow"><span className="eyebrow-dot" /> OTS journal</p>
          <h1>Ideas that move brands forward.</h1>
          <p className="inner-hero-description">Practical thinking on activations, campaign planning, measurement and building attention in the real world.</p>
          <span className="inner-hero-index">OTS / BLOG</span>
        </div>
        <div className="inner-hero-art" aria-hidden="true"><div /><span>OTS</span></div>
      </section>

      <BlogListing />

      <section className="page-cta content-wrap">
        <div>
          <p className="eyebrow">Have a brief?</p>
          <h2>Let&apos;s put your brand<br />where attention is.</h2>
        </div>
        <Link className="button button-dark" href="/contact/">Start a conversation <span aria-hidden="true">↗</span></Link>
      </section>
    </>
  );
}
