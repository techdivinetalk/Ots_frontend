import type { Metadata } from "next";

const defaultSiteUrl = "https://otscommunications.com";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || defaultSiteUrl).replace(/\/+$/, "");
export const organizationId = `${siteUrl}/#organization`;
export const websiteId = `${siteUrl}/#website`;
export const socialImage = `${siteUrl}/about-section.jpg`;

export function absoluteSiteUrl(path: string) {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageMetadataInput = {
  path: string;
  title: string;
  description: string;
  keyword: string;
  indexable?: boolean;
  image?: {
    url: string;
    alt: string;
  };
};

export function createPageMetadata(page: PageMetadataInput): Metadata {
  const canonical = page.path ? `/${page.path}/` : "/";
  const image = page.image ?? {
    url: socialImage,
    alt: "OTS Communications integrated media and brand activation campaign",
  };
  const isArticle = page.path.startsWith("insights/");

  return {
    title: page.title,
    description: page.description,
    keywords: [page.keyword, "OTS Communications", "India"],
    alternates: { canonical },
    robots: page.indexable === false ? { index: false, follow: true } : undefined,
    openGraph: {
      title: page.title,
      description: page.description,
      url: canonical,
      siteName: "OTS Communications",
      type: isArticle ? "article" : "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [image],
    },
  };
}
