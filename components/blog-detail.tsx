
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getBlogPost, type BlogPost } from "@/lib/blog";
import { absoluteSiteUrl, organizationId, websiteId } from "@/lib/site-seo";

export function BlogDetail({ slug }: { slug: string }) {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let active = true;

    getBlogPost(slug)
      .then((result) => {
        if (active) {
          setPost(result ?? null);
          setIsLoading(false);
        }
      })
      .catch((error: unknown) => {
        console.error(`Failed to load blog "${slug}" in the browser.`, error);
        if (active) {
          setHasError(true);
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (isLoading) {
    return <p className="content-wrap" role="status">Loading article…</p>;
  }

  if (hasError || !post) {
    return (
      <section className="content-wrap" role={hasError ? "alert" : undefined}>
        <p>{hasError ? "This article is temporarily unavailable." : "This article could not be found."}</p>
        <Link className="blog-featured-link" href="/blog/">Back to blog</Link>
      </section>
    );
  }

  const postUrl = absoluteSiteUrl(`/blog/${post.slug}/`);
  const breadcrumbId = `${postUrl}#breadcrumb`;
  const category = post.category ?? "Journal";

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
                datePublished: post.publishedAt ?? post.date,
                inLanguage: "en",
                author: { "@id": organizationId },
                publisher: { "@id": organizationId },
                isPartOf: { "@id": websiteId },
                breadcrumb: { "@id": breadcrumbId },
                image: post.image ?? absoluteSiteUrl("/about-section.jpg"),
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
      <section className="inner-hero blog-detail-hero">
        <div className="content-wrap inner-hero-inner">
          <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><Link href="/blog/">Blog</Link><span>/</span><span>{category}</span></div>
          <p className="eyebrow"><span className="eyebrow-dot" /> {category}</p>
          <h1>{post.title}</h1>
          {post.excerpt && <p className="inner-hero-description">{post.excerpt}</p>}
          <span className="inner-hero-index">OTS / BLOG{post.readTime ? ` / ${post.readTime.toUpperCase()}` : ""}</span>
        </div>
      </section>

      {post.image && (
        <figure className="blog-detail-cover">
          <div className="blog-detail-cover-frame">
            <Image
              className="blog-detail-cover-image"
              src={post.image}
              alt={post.title}
              width={1600}
              height={1067}
              sizes="(max-width: 760px) 100vw, 1200px"
              loading="eager"
              unoptimized
            />
          </div>
        </figure>
      )}

      <article className="blog-detail content-wrap">
        <div className="blog-detail-layout">
          <aside className="blog-detail-aside">
            {post.date && <div className="blog-detail-meta-item"><span>Published</span><p>{post.date}</p></div>}
            {post.readTime && <div className="blog-detail-meta-item"><span>Reading time</span><p>{post.readTime}</p></div>}
            <div className="blog-detail-meta-item"><span>Topic</span><p>{category}</p></div>
          </aside>
          <div className="blog-detail-content">
            {(post.sections ?? []).map((section) => (
              <section className="blog-detail-section" key={section.title}>
                <h2>{section.title}</h2>
                <p>{section.copy}</p>
                {section.points && <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}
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
