import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/content-page";
import { getPageByPath, sitePages } from "@/lib/site-content";

type RouteProps = {
  params: Promise<{ slug: string[] }>;
};

export function generateStaticParams() {
  return sitePages.map((page) => ({ slug: page.path.split("/") }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getPageByPath(slug.join("/"));

  if (!page) {
    return {};
  }

  return {
    title: page.title,
    description: page.description,
    keywords: [page.keyword, "OTS Communications", "India"],
    alternates: {
      canonical: `/${page.path}/`,
    },
    robots: page.indexable === false ? { index: false, follow: true } : undefined,
    openGraph: {
      title: page.title,
      description: page.description,
      url: `/${page.path}/`,
      siteName: "OTS Communications",
      type: page.path.startsWith("insights/") ? "article" : "website",
    },
  };
}

async function StaticContentPage({ params }: RouteProps) {
  const { slug } = await params;
  const page = getPageByPath(slug.join("/"));

  if (!page) {
    notFound();
  }

  return <ContentPage page={page} />;
}

export default function StaticContentRoute({ params }: RouteProps) {
  return (
    <Suspense fallback={null}>
      <StaticContentPage params={params} />
    </Suspense>
  );
}
