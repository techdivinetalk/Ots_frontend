import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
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
  metadataBase: new URL("https://otscommunications.com"),
  title: {
    default: "BTL Activation Agency in Mumbai | OTS Communications",
    template: "%s | OTS Communications",
  },
  description:
    "OTS Communications brings together BTL activations, integrated media, retail, OOH and digital to help brands earn attention across India.",
  openGraph: {
    title: "OTS Communications — Integrated Media",
    description:
      "Integrated media and BTL activations, planned and delivered for real-world attention.",
    url: "https://otscommunications.com",
    siteName: "OTS Communications",
    type: "website",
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
                  "@id": "https://otscommunications.com/#organization",
                  name: "OTS Communications (I) Pvt Ltd",
                  url: "https://otscommunications.com",
                  email: "james@otscommunications.com",
                  description:
                    "Integrated media and BTL activations, planned and delivered for real-world attention.",
                  areaServed: "Mumbai, India",
                },
                {
                  "@type": "WebSite",
                  "@id": "https://otscommunications.com/#website",
                  name: "OTS Communications",
                  url: "https://otscommunications.com",
                  publisher: { "@id": "https://otscommunications.com/#organization" },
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
