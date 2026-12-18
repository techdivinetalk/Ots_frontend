import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/blog";
import { absoluteSiteUrl, organizationId, websiteId } from "@/lib/site-seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}/`,
      type: "article",
    },
  };
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  const postUrl = absoluteSiteUrl(`/blog/${post.slug}/`);
  const breadcrumbId = `${postUrl}#breadcrumb`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BlogPosting",
                "@id": `${postUrl}#article`,
                headline: post.title,
                description: post.excerpt,
                url: postUrl,
                datePublished: post.date,
                inLanguage: "en",
                author: { "@id": organizationId },
                publisher: { "@id": organizationId },
                isPartOf: { "@id": websiteId },
                breadcrumb: { "@id": breadcrumbId },
                image: absoluteSiteUrl("/about-section.jpg"),
              },
              {
                "@type": "BreadcrumbList",
                "@id": breadcrumbId,
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: absoluteSiteUrl("/") },
                  { "@type": "ListItem", position: 2, name: "Blog", item: absoluteSiteUrl("/blog/") },
                  { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
                ],
              },
            ],
          }).replace(/</g, "\\u003c"),
        }}
      />
      <section className="inner-hero">
        <div className="content-wrap inner-hero-inner">
          <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><Link href="/blog/">Blog</Link><span>/</span><span>{post.category}</span></div>
          <p className="eyebrow"><span className="eyebrow-dot" /> {post.category}</p>
          <h1>{post.title}</h1>
          <p className="inner-hero-description">{post.excerpt}</p>
          <span className="inner-hero-index">OTS / BLOG / {post.readTime.toUpperCase()}</span>
        </div>
        <div className="inner-hero-art" aria-hidden="true"><div /><span>OTS</span></div>
      </section>

      <article className="blog-detail content-wrap">
        <div className="blog-detail-layout">
          <aside className="blog-detail-aside">
            <span>Published</span>
            <p>{post.date}</p>
            <span>Reading time</span>
            <p>{post.readTime}</p>
            <span>Topic</span>
            <p>{post.category}</p>
          </aside>
          <div className="blog-detail-content">
            {post.sections.map((section) => (
              <section className="blog-detail-section" key={section.title}>
                <h2>{section.title}</h2>
                <p>{section.copy}</p>
                {section.points && (
                  <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </article>

      <section className="page-cta content-wrap">
        <div>
          <p className="eyebrow">Ready to activate?</p>
          <h2>Let&apos;s turn the idea<br />into an experience.</h2>
        </div>
        <Link className="button button-dark" href="/contact/">Start a conversation <span aria-hidden="true">↗</span></Link>
      </section>
    </>
  );
}
