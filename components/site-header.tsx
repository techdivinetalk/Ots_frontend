import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "BTL activations", href: "/btl-activations/" },
  { label: "Portfolio", href: "/portfolio/" },
  { label: "Insights", href: "/insights/" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="OTS Communications home">
          <span className="brand-icon" aria-hidden="true"><i /><i /><i /></span>
          <span className="brand-wordmark">OTS<small>COMMUNICATIONS</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
        </nav>
        <Link className="header-cta" href="/contact/">Brief us <span aria-hidden="true">↗</span></Link>
        <details className="mobile-menu">
          <summary aria-label="Open navigation menu"><span /><span /></summary>
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
            <Link href="/contact/">Brief us ↗</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
