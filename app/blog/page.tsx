import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/blog";
import { absoluteSiteUrl, organizationId, websiteId } from "@/lib/site-seo";

export const metadata: Metadata = {
  title: "BTL Marketing Blog",
  description: "Practical articles on BTL activations, campaign planning, measurement and brand experience.",
  alternates: { canonical: "/blog/" },
};

export default function BlogListingPage() {
  const [featured, ...posts] = blogPosts;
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
                blogPost: blogPosts.map((post) => ({
                  "@type": "BlogPosting",
                  headline: post.title,
                  description: post.excerpt,
                  url: absoluteSiteUrl(`/blog/${post.slug}/`),
                  datePublished: post.date,
                })),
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

      <section className="blog-listing content-wrap">
        <div className="blog-listing-heading">
          <h2>Latest articles</h2>
          <span>{blogPosts.length} stories</span>
        </div>

        {featured && (
          <article className="blog-featured">
            <div className="blog-featured-art" aria-hidden="true" />
            <div className="blog-featured-copy">
              <p className="eyebrow">{featured.category}</p>
              <h2>{featured.title}</h2>
              <p>{featured.excerpt}</p>
              <div className="blog-meta"><span>{featured.date}</span><span>{featured.readTime}</span></div>
              <Link className="blog-featured-link" href={`/blog/${featured.slug}/`}>Read article ↗</Link>
            </div>
          </article>
        )}

        <div className="blog-grid">
          {posts.map((post) => (
            <Link className="blog-card" href={`/blog/${post.slug}/`} key={post.slug}>
              <p className="eyebrow">{post.category}</p>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <div className="blog-meta"><span>{post.date}</span><span>{post.readTime}</span></div>
              <span className="blog-card-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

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
