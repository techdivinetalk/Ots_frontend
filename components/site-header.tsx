"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Deliverables", href: "/deliverables/" },
  { label: "BTL activations", href: "/btl-activations/" },
  { label: "Portfolio", href: "/portfolio/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
];

const mobileNavigation = [
  ...navigation,
  { label: "Industries", href: "/industries/" },
  { label: "Privacy & terms", href: "/privacy-terms/" },
  { label: "Mall activations", href: "/btl-activations/mall-activations/" },
  { label: "Sampling campaigns", href: "/btl-activations/sampling/" },
  { label: "Retail & in-store promotions", href: "/btl-activations/retail-in-store/" },
  { label: "Society & RWA activations", href: "/btl-activations/society-activations/" },
  { label: "College activations", href: "/btl-activations/college-activations/" },
  { label: "Rural activations", href: "/btl-activations/rural-activations/" },
  { label: "Roadshows & van campaigns", href: "/btl-activations/roadshows/" },
  { label: "Product launches & events", href: "/btl-activations/launches-events/" },
];

function normalizePath(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

function activeHref(pathname: string, items: typeof navigation) {
  const currentPath = normalizePath(pathname);
  return items
    .filter((item) => {
      const targetPath = normalizePath(item.href);
      return currentPath === targetPath || (targetPath !== "/" && currentPath.startsWith(`${targetPath}/`));
    })
    .sort((left, right) => normalizePath(right.href).length - normalizePath(left.href).length)[0]?.href;
}

export function SiteHeader() {
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  const activeNavigationHref = activeHref(pathname, navigation);
  const activeMobileNavigationHref = activeHref(pathname, mobileNavigation);

  function closeMobileMenu() {
    if (mobileMenuRef.current) {
      mobileMenuRef.current.open = false;
    }
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="OTS Communications home" onClick={closeMobileMenu}>
          <span className="brand-icon" aria-hidden="true"><i /><i /><i /></span>
          <span className="brand-wordmark">OTS<small>COMMUNICATIONS</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              href={item.href}
              key={item.href}
              onClick={closeMobileMenu}
              aria-current={item.href === activeNavigationHref ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="header-cta" href="/contact/" onClick={closeMobileMenu}>Brief us </Link>
        <details className="mobile-menu" ref={mobileMenuRef}>
          <summary aria-label="Toggle navigation menu"><span /><span /></summary>
          <nav aria-label="Mobile navigation">
            {mobileNavigation.map((item) => (
              <Link
                href={item.href}
                key={item.href}
                onClick={closeMobileMenu}
                aria-current={item.href === activeMobileNavigationHref ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact/" onClick={closeMobileMenu}>Brief us </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
