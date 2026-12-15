import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { BeforeAfter, Gallery, JsonLd, PageHero, quoteHref } from "@sites/ui";
import { contentJsonLd } from "@/lib/seo";
import { site } from "@/site.config";
import type { ContentPage } from "@sites/content/csi";
import { pageQuote } from "@/lib/quote";

export function Needs({ items }: { items: string[] }) {
  return (
    <aside className="needs" aria-label="Content still to come">
      <h3>Still to come from CSI</h3>
      <ul>{items.map((n) => (<li key={n}>{n}</li>))}</ul>
    </aside>
  );
}

export function Pdf({ href, title }: { href: string; title: string }) {
  return (
    <a className="doc-link" href={href} target="_blank" rel="noopener">
      <span className="doc-icon" aria-hidden="true">PDF</span>
      <span><b>{title}</b><small>Download the PDF</small></span>
    </a>
  );
}

/** Renders any text page (from the editor, or packages/content/src/csi/pages.ts). */
export function ContentView({ page, crumbs }: { page: ContentPage; crumbs: { label: string; href?: string }[] }) {
  const quote = pageQuote(page.path, page.title);
  const top = "/" + page.path.split("/")[0];
  return (
    <>
      <SiteHeader current={top} quote={quote} />
      <main id="main">
        {contentJsonLd(page, crumbs.length > 1 ? crumbs[0].label : undefined).map((d, i) => (<JsonLd key={i} data={d} />))}
        <PageHero crumb={crumbs.map((c) => c.label).join(" / ")} title={page.title} body={page.summary} />
        {page.gallery?.length ? (
          <section className="section">
            <div className="wrap product-top">
              <Gallery images={page.gallery} label={`${page.title} photos`} />
              <div>
                {page.blocks[0]?.body?.map((p) => (<p key={p.slice(0, 30)} style={{ fontSize: 18, marginBottom: 16 }}>{p}</p>))}
                {page.links?.length ? <div className="btn-row" style={{ margin: "8px 0 20px" }}>{page.links.map((l) => (<a key={l.href} className="btn btn-outline" href={l.href} target={l.external ? "_blank" : undefined} rel={l.external ? "noopener" : undefined}>{l.label}</a>))}</div> : null}
                {page.sheets?.length ? <div style={{ display: "grid", gap: 12, marginTop: 8 }}>{page.sheets.map((s) => (<Pdf key={s.href} {...s} />))}</div> : null}
                <div className="btn-row" style={{ marginTop: 20 }}>
                  <Link href={quoteHref(quote)} className="btn btn-primary">Get a quote</Link>
                  <a href={site.phoneHref} className="btn btn-outline">Call {site.phone}</a>
                </div>
              </div>
            </div>
          </section>
        ) : null}
        {page.blocks.map((b, i) => {
          if (page.gallery?.length && i === 0 && !b.heading && !b.list && !b.cards && !b.beforeAfter) return null;
          const bodyShown = page.gallery?.length && i === 0;
          return (
            <section key={i} className={`section${b.tint ? " tint" : ""}`} style={{ paddingTop: i === 0 && !page.gallery?.length ? 56 : undefined, paddingBottom: 40 }}>
              <div className="wrap">
                {b.heading ? <h2 className="h2" style={{ fontSize: 30, marginBottom: 18 }}>{b.heading}</h2> : null}
                {!bodyShown && b.body ? <div style={{ maxWidth: "44em" }}>{b.body.map((p) => (<p key={p.slice(0, 30)} style={{ fontSize: 18, marginBottom: 16 }}>{p}</p>))}</div> : null}
                {b.list ? <ul className="checks" style={{ maxWidth: "44em", marginTop: 8 }}>{b.list.map((x) => (<li key={x}>{x}</li>))}</ul> : null}
                {b.beforeAfter ? <div className="grid cols-2" style={{ gap: 28 }}>{b.beforeAfter.map((x) => (<BeforeAfter key={x.before.src} before={x.before} after={x.after} caption={x.caption} />))}</div> : null}
                {b.cards ? (
                  <div className="grid cols-3" style={{ marginTop: 20 }}>
                    {b.cards.map((c) => {
                      const inner = (<>
                        {c.image ? <img className="photo contain" src={c.image} alt="" loading="lazy" style={{ aspectRatio: "4 / 3" }} /> : null}
                        <div className="card-body"><h3>{c.title}</h3><p className="muted">{c.body}</p>{c.href ? <span className="more">Learn more</span> : null}</div>
                      </>);
                      return c.href ? <Link key={c.title} href={c.href} className="card">{inner}</Link> : <div key={c.title} className="card">{inner}</div>;
                    })}
                  </div>
                ) : null}
              </div>
            </section>
          );
        })}
        {!page.gallery?.length && (page.sheets?.length || page.links?.length) ? (
          <section className="section" style={{ paddingTop: 0, paddingBottom: 40 }}>
            <div className="wrap">
              {page.links?.length ? <div className="btn-row" style={{ marginBottom: 20 }}>{page.links.map((l) => (<a key={l.href} className="btn btn-outline" href={l.href} target={l.external ? "_blank" : undefined} rel={l.external ? "noopener" : undefined}>{l.label}</a>))}</div> : null}
              {page.sheets?.length ? <div className="grid cols-3" style={{ gap: 14 }}>{page.sheets.map((s) => (<Pdf key={s.href} {...s} />))}</div> : null}
            </div>
          </section>
        ) : null}
        {page.needs?.length ? <section className="section" style={{ paddingTop: 0, paddingBottom: 40 }}><div className="wrap"><Needs items={page.needs} /></div></section> : null}
        <section className="section">
          <div className="wrap cta-band">
            <div style={{ maxWidth: "36em" }}>
              <h2 className="h2" style={{ fontSize: 34, marginBottom: 10 }}>{page.cta?.title ?? "Talk to CSI"}</h2>
              <p style={{ fontSize: 18 }}>{page.cta?.body ?? "Tell us about your line. We will call you back to talk it through."}</p>
            </div>
            <Link href={quoteHref(quote)} className="btn">Get a quote</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
