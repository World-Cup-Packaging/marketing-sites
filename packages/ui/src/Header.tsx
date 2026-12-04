import Link from "next/link";
import type { SiteConfig } from "./types";

export function Header({ site, current }: { site: SiteConfig; current?: string }) {
  return (
    <header className="site-header">
      <a className="skip" href="#main">Skip to content</a>
      <Link href="/" className="brand" aria-label={`${site.name} home`}>
        {site.logo}
      </Link>
      <nav className="nav" aria-label="Main">
        {site.nav.map((n) => (
          <Link key={n.href} href={n.href} aria-current={current === n.href ? "page" : undefined}>
            {n.label}
          </Link>
        ))}
      </nav>
      <div className="header-actions">
        <Link href="/login" className="btn btn-outline">Customer login</Link>
        <Link href="/contact" className="btn btn-primary">Get a quote</Link>
      </div>
    </header>
  );
}
