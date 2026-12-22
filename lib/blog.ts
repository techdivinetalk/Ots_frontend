import { getApiData } from "@/lib/ots-api";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt?: string;
  category?: string;
  date?: string;
  publishedAt?: string;
  readTime?: string;
  image?: string;
  featured?: boolean;
  sections?: { title: string; copy: string; points?: string[] }[];
};

type ApiBlogSummary = {
  title: string;
  slug: string;
  image: string | null;
  is_published: boolean;
  created_at: string;
};

type ApiBlogDetail = ApiBlogSummary & {
  description: string;
  meta_description: string | null;
  category?: { name: string } | null;
  sub_category?: { name: string } | null;
};

function formatBlogDate(value: string): string | undefined {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return undefined;

  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function mapBlogSummary(post: ApiBlogSummary): BlogPost {
  return {
    slug: post.slug,
    title: post.title,
    date: formatBlogDate(post.created_at),
    publishedAt: post.created_at,
    image: post.image ?? undefined,
  };
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const posts = await getApiData<ApiBlogSummary[]>("blogs");
  return posts.filter((post) => post.is_published).map(mapBlogSummary);
}

export async function getBlogPost(slug: string): Promise<BlogPost | undefined> {
  const post = await getApiData<ApiBlogDetail>(`blogs/${encodeURIComponent(slug)}`);
  if (!post.is_published) return undefined;

  return {
    ...mapBlogSummary(post),
    excerpt: post.meta_description || post.description,
    category: post.sub_category?.name || post.category?.name || "Journal",
    sections: post.description
      ? [{ title: "About this article", copy: post.description }]
      : [],
  };
}
