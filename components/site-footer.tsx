import Link from "next/link";
import { ApiPolicyLinks, ApiSettings } from "@/components/api-directory";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main content-wrap">
        <div className="footer-brand">
          <Link className="brand brand-footer" href="/" aria-label="OTS Communications home">
            <span className="brand-icon" aria-hidden="true"><i /><i /><i /></span>
            <span className="brand-wordmark">OTS<small>COMMUNICATIONS</small></span>
          </Link>
          <ApiSettings />
        </div>
        <nav className="footer-page-directory" aria-label="Footer page directory">
          <p className="eyebrow">Explore every page</p>
          <div className="footer-directory-grid">
            <div className="footer-column">
              <span className="footer-column-title">The company</span>
              <Link href="/">Home</Link>
              <Link href="/about/">About</Link>
              <Link href="/services/">Services</Link>
              <Link href="/deliverables/">Deliverables</Link>
              <Link href="/portfolio/">Portfolio</Link>
              <Link href="/industries/">Industries</Link>
              <Link href="/insights/">Insights</Link>
              <Link href="/blog/">Blog</Link>
            </div>
            <div className="footer-column">
              <span className="footer-column-title">BTL activations</span>
              <Link href="/btl-activations/">Overview</Link>
              <Link href="/btl-activations/mall-activations/">Mall activations</Link>
              <Link href="/btl-activations/sampling/">Sampling campaigns</Link>
              <Link href="/btl-activations/retail-in-store/">Retail &amp; in-store</Link>
              <Link href="/btl-activations/society-activations/">Society &amp; RWA</Link>
              <Link href="/btl-activations/college-activations/">College activations</Link>
              <Link href="/btl-activations/rural-activations/">Rural activations</Link>
              <Link href="/btl-activations/roadshows/">Roadshows &amp; vans</Link>
              <Link href="/btl-activations/launches-events/">Launches &amp; events</Link>
            </div>
          </div>
        </nav>
        <div className="footer-column">
          <p className="eyebrow">Get in touch</p>
          <Link href="/contact/">Start a conversation ↗</Link>
          <span className="footer-column-title">Policies</span>
          <ApiPolicyLinks />
        </div>
      </div>
      <div className="footer-bottom content-wrap">
        <span>© OTS Communications (I) Pvt Ltd</span>
        <span>Integrated media, made to move people.</span>
        <a href="https://mlabsdigital.org/" target="_blank" rel="noreferrer">Powered by MLabs Digital ↗</a>
      </div>
    </footer>
  );
}
