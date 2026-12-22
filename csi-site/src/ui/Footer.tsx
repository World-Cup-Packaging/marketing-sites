import Link from "next/link";
import type { SiteConfig } from "./types";

export function Footer({ site }: { site: SiteConfig }) {
  const a = site.address;
  return (
    <footer className="site-footer">
      <div className="wrap grid">
        <div>
          <b>{site.legalName}</b>
          {a.street}<br />{a.city}, {a.region} {a.zip}<br />
          <a href={site.phoneHref}>{site.phone}</a>
          {site.email ? (<><br /><a href={`mailto:${site.email}`}>{site.email}</a></>) : null}
        </div>
        <nav className="footer-links" aria-label="Footer">
          {site.nav.map((n) => (<Link key={n.href} href={n.href}>{n.label}</Link>))}
        </nav>
        <nav className="footer-links" aria-label="Account">
          <Link href="/login">Customer login</Link>
          <Link href="/contact">Get a quote</Link>
        </nav>
        {site.sister ? (
          <div className="footer-links">
            <span style={{ color: "#fff", fontWeight: 600 }}>{site.sister.title}</span>
            <span>{site.sister.text}</span>
            <a className="accent-link" href={site.sister.href}>{site.sister.label}</a>
          </div>
        ) : null}
      </div>
      <p className="legal">© {new Date().getFullYear()} {site.legalName.replace(/\.$/, "")}. Made in the USA. <Link href="/privacy">Privacy policy</Link></p>
    </footer>
  );
}
