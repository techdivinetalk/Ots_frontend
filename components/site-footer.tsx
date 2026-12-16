import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main content-wrap">
        <div className="footer-brand">
          <Link className="brand brand-footer" href="/" aria-label="OTS Communications home">
            <span className="brand-icon" aria-hidden="true"><i /><i /><i /></span>
            <span className="brand-wordmark">OTS<small>COMMUNICATIONS</small></span>
          </Link>
          <p>OTS Communications (I) Pvt Ltd — Integrated media, planned and delivered.</p>
        </div>
        <div className="footer-column">
          <p className="eyebrow">Explore</p>
          <Link href="/about/">About</Link>
          <Link href="/services/">Services</Link>
          <Link href="/btl-activations/">BTL activations</Link>
          <Link href="/deliverables/">Deliverables</Link>
          <Link href="/portfolio/">Portfolio</Link>
          <Link href="/industries/">Industries</Link>
          <Link href="/insights/">Insights</Link>
        </div>
        <div className="footer-column">
          <p className="eyebrow">Get in touch</p>
          <a href="mailto:james@otscommunications.com">james@otscommunications.com</a>
          <Link href="/contact/">Start a conversation ↗</Link>
          <Link href="/privacy-terms/">Privacy &amp; terms</Link>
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
