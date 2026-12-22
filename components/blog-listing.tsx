"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getBlogPosts, type BlogPost } from "@/lib/blog";

export function BlogListing() {
  const [posts, setPosts] = useState<BlogPost[] | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let active = true;

    getBlogPosts()
      .then((result) => {
        if (active) setPosts(result);
      })
      .catch((error: unknown) => {
        console.error("Failed to load blog posts in the browser.", error);
        if (active) setHasError(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const [featured, ...remainingPosts] = posts ?? [];

  return (
    <section className="blog-listing content-wrap">
      <div className="blog-listing-heading">
        <h2>Latest articles</h2>
        {posts && <span>{posts.length} stories</span>}
      </div>

      {hasError ? (
        <p role="alert">Articles are temporarily unavailable. Please try again later.</p>
      ) : !posts ? (
        <p role="status">Loading articles…</p>
      ) : posts.length === 0 ? (
        <p>No articles are available right now.</p>
      ) : (
        <>
          {featured && (
            <article className="blog-featured">
              <div className={`blog-featured-art${featured.image ? " blog-featured-art-with-image" : ""}`} aria-hidden="true">
                {featured.image && <Image className="blog-featured-image" src={featured.image} alt="" width={1200} height={900} unoptimized />}
              </div>
              <div className="blog-featured-copy">
                <p className="eyebrow"><span className="eyebrow-dot" /> Featured story</p>
                <h2>{featured.title}</h2>
                {featured.excerpt && <p>{featured.excerpt}</p>}
                <div className="blog-meta">
                  {featured.date && <span>{featured.date}</span>}
                  {featured.readTime && <span>{featured.readTime}</span>}
                </div>
                <Link className="blog-featured-link" href={`/blog/${featured.slug}/`}>Read article ↗</Link>
              </div>
            </article>
          )}

          <div className="blog-grid">
            {remainingPosts.map((post) => (
              <Link className="blog-card" href={`/blog/${post.slug}/`} key={post.slug}>
                {post.image && <Image className="blog-card-image" src={post.image} alt="" width={600} height={360} unoptimized />}
                <div className="blog-card-copy">
                  {post.category && <p className="eyebrow">{post.category}</p>}
                  <h3>{post.title}</h3>
                  {post.excerpt && <p>{post.excerpt}</p>}
                  <div className="blog-meta">
                    {post.date && <span>{post.date}</span>}
                    {post.readTime && <span>{post.readTime}</span>}
                  </div>
                </div>
                <span className="blog-card-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
