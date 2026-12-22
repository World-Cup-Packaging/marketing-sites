import Link from "next/link";
import type { NavItem, SiteConfig } from "./types";
import { quoteHref, type QuotePrefill } from "./prefill";

const isCurrent = (n: NavItem, current?: string): boolean =>
  !!current && (current === n.href || current.startsWith(n.href + "/") || !!n.children?.some((c) => isCurrent(c, current)));

function SubList({ items }: { items: NavItem[] }) {
  return (
    <ul>
      {items.map((c) => (
        <li key={c.href}>
          <Link href={c.href}>{c.label}</Link>
          {c.children?.length ? <SubList items={c.children} /> : null}
        </li>
      ))}
    </ul>
  );
}

/**
 * Site header. Menu items can have sub-pages: on a computer they open on hover or keyboard focus,
 * on a phone the whole menu sits behind a "Menu" button.
 */
export function Header({ site, current, quote }: { site: SiteConfig; current?: string; quote?: QuotePrefill }) {
  const hasSubmenus = site.nav.some((n) => n.children?.length);
  return (
    <header className={`site-header${hasSubmenus ? " has-submenus" : ""}`}>
      <a className="skip" href="#main">Skip to content</a>
      <Link href="/" className="brand" aria-label={`${site.name} home`}>
        {site.logo}
      </Link>
      <nav className="nav nav-desktop" aria-label="Main">
        {site.nav.map((n) => (
          <div key={n.href} className={`nav-item${n.children?.length ? " has-sub" : ""}`}>
            <Link href={n.href} aria-current={isCurrent(n, current) ? "page" : undefined}>{n.label}</Link>
            {n.children?.length ? <div className="nav-sub"><SubList items={n.children} /></div> : null}
          </div>
        ))}
      </nav>
      {hasSubmenus ? (
        <details className="nav-mobile">
          <summary>Menu</summary>
          <nav aria-label="Main menu">
            <ul>
              {site.nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="top">{n.label}</Link>
                  {n.children?.length ? <SubList items={n.children} /> : null}
                </li>
              ))}
            </ul>
          </nav>
        </details>
      ) : null}
      <div className="header-actions">
        <Link href="/login" className="btn btn-outline">Customer login</Link>
        <Link href={quoteHref(quote)} className="btn btn-primary">Get a quote</Link>
      </div>
    </header>
  );
}
