import type { Metadata } from "next";
import { BlogDetail } from "@/components/blog-detail";
import { getBlogPosts } from "@/lib/blog";

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const canonical = `/blog/${slug}/`;
  const description = "Read practical articles and insights from OTS Communications.";

  return {
    title: "OTS Journal",
    description,
    alternates: { canonical },
    openGraph: {
      title: "OTS Journal",
      description,
      url: canonical,
      type: "article",
    },
  };
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <BlogDetail slug={slug} />;
}
