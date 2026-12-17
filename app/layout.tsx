import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { absoluteSiteUrl, organizationId, siteUrl, socialImage, websiteId } from "@/lib/site-seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "BTL Activation Agency in Mumbai | OTS Communications",
    template: "%s | OTS Communications",
  },
  description:
    "OTS Communications brings together BTL activations, integrated media, retail, OOH and digital to help brands earn attention across India.",
  applicationName: "OTS Communications",
  authors: [{ name: "OTS Communications" }],
  creator: "OTS Communications",
  publisher: "OTS Communications (I) Pvt Ltd",
  openGraph: {
    title: "OTS Communications — Integrated Media",
    description:
      "Integrated media and BTL activations, planned and delivered for real-world attention.",
    url: siteUrl,
    siteName: "OTS Communications",
    type: "website",
    images: [{ url: socialImage, alt: "OTS Communications out-of-home brand activation display" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "OTS Communications — Integrated Media",
    description: "Integrated media and BTL activations, planned and delivered for real-world attention.",
    images: [socialImage],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body suppressHydrationWarning>
        <SiteHeader />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": organizationId,
                  name: "OTS Communications (I) Pvt Ltd",
                  url: siteUrl,
                  email: "james@otscommunications.com",
                  description:
                    "Integrated media and BTL activations, planned and delivered for real-world attention.",
                  areaServed: [
                    { "@type": "City", name: "Mumbai" },
                    { "@type": "Country", name: "India" },
                  ],
                  founder: {
                    "@type": "Person",
                    name: "James Varghese",
                    jobTitle: "Founder & CEO",
                  },
                  contactPoint: {
                    "@type": "ContactPoint",
                    contactType: "business enquiries",
                    email: "james@otscommunications.com",
                    availableLanguage: "English",
                  },
                },
                {
                  "@type": "WebSite",
                  "@id": websiteId,
                  name: "OTS Communications",
                  url: siteUrl,
                  publisher: { "@id": organizationId },
                  inLanguage: "en",
                },
                {
                  "@type": "WebPage",
                  "@id": `${siteUrl}/#webpage`,
                  url: absoluteSiteUrl("/"),
                  name: "BTL Activation Agency in Mumbai | OTS Communications",
                  isPartOf: { "@id": websiteId },
                  about: { "@id": organizationId },
                  inLanguage: "en",
                },
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
