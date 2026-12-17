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
};

export function createPageMetadata(page: PageMetadataInput): Metadata {
  const canonical = `/${page.path}/`;
  const image = {
    url: socialImage,
    alt: "OTS Communications out-of-home brand activation display",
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
