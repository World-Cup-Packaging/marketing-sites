import type { Metadata } from "next";
import Link from "next/link";
import { BeforeAfter, Gallery, JsonLd, PageHero, quoteHref } from "@/ui";
import { getRebuilds, rebuildsDescription } from "@/content";
import { Pdf } from "@/components/ContentView";
import { SiteFooter, SiteHeader, TextWithLinks } from "@/components/SiteChrome";
import { breadcrumbJsonLd, pageMeta, serviceJsonLd } from "@/lib/seo";

export const revalidate = 3600; // a publish refreshes it at once (hooks/revalidate.ts)

const shareImage = { src: "/images/rebuild-gec124-after.webp", alt: "GEC dual turret winder after a CSI rebuild" };

export async function generateMetadata(): Promise<Metadata> {
  const page = await getRebuilds();
  return pageMeta({ title: "Machine rebuilds and upgrades", description: rebuildsDescription, path: "/rebuilds", image: shareImage, seo: page.seo });
}

const rebuildQuote = { need: "A rebuild or upgrade" };

// The page's words, photos and PDFs come from the editor's "Rebuilds overview page"
// An emptied section is left out.
export default async function Rebuilds() {
  const page = await getRebuilds();
  const { beforeAfter: ba, services, loaner, featured: f, cta } = page;
  return (
    <>
      <SiteHeader current="/rebuilds" quote={rebuildQuote} />
      <main id="main">
        <JsonLd data={breadcrumbJsonLd([{ name: "Rebuilds", path: "/rebuilds" }])} />
        <JsonLd data={serviceJsonLd({ name: "Machine rebuilds and upgrades", description: page.seo?.description || rebuildsDescription, path: "/rebuilds", image: page.seo?.image || shareImage.src })} />
        <PageHero crumb="Rebuilds" title={page.title} body={page.summary} />
        {page.steps.length ? (
          <section className="section">
            <div className="wrap grid cols-4">
              {page.steps.map((s, i) => (<div key={s.title} className="card flat"><span className="step-num">{i + 1}</span><h3>{s.title}</h3><p className="muted">{s.body}</p></div>))}
            </div>
          </section>
        ) : null}
        {page.subpages.length ? (
          <section className="section" style={page.steps.length ? { paddingTop: 0 } : undefined}>
            <div className="wrap">
              {page.cardsHeading ? <h2 className="h2" style={{ fontSize: 30, marginBottom: 20 }}>{page.cardsHeading}</h2> : null}
              <div className="grid cols-3">
                {page.subpages.map((x) => (<Link key={x.href} href={x.href} className="card"><div className="card-body"><h3>{x.title}</h3><p className="muted">{x.body}</p><span className="more">Learn more</span></div></Link>))}
              </div>
            </div>
          </section>
        ) : null}
        {ba.sets.length ? (
          <section className="section dark">
            <div className="wrap">
              {ba.eyebrow ? <p className="eyebrow">{ba.eyebrow}</p> : null}
              {ba.heading ? <h2 className="h2">{ba.heading}</h2> : null}
              {ba.body ? <p className="lead" style={{ marginBottom: 40 }}>{ba.body}</p> : null}
              <div className="grid cols-3">
                {ba.sets.map((r) => (
                  <div key={r.title}>
                    <h3 style={{ fontSize: 20, marginBottom: 12 }}>{r.title}</h3>
                    <div style={{ display: "grid", gap: 20 }}>
                      {r.views.map((v, i) => (
                        <BeforeAfter key={`${v.label}-${i}`} before={v.before} after={v.after} caption={r.views.length > 1 && v.label ? `${v.label} view` : undefined} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}
        {services.items.length ? (
          <section className="section">
            <div className="wrap">
              {services.eyebrow ? <p className="eyebrow">{services.eyebrow}</p> : null}
              {services.heading ? <h2 className="h2" style={{ marginBottom: 32 }}>{services.heading}</h2> : null}
              <div className="grid cols-2" style={{ gap: 24 }}>
                {services.items.map((x) => (
                  <div key={x.title} className="card flat">
                    <h3>{x.title}</h3>
                    <p>{x.body}</p>
                    {x.note ? <p className="muted">{x.note}</p> : null}
                    {x.sheet ? <Pdf {...x.sheet} /> : null}
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}
        {loaner.heading ? (
          <section className="section tint" id="loaner">
            <div className="wrap split" style={{ alignItems: "start" }}>
              <div>
                {loaner.eyebrow ? <p className="eyebrow">{loaner.eyebrow}</p> : null}
                <h2 className="h2">{loaner.heading}</h2>
                {loaner.body ? <p style={{ fontSize: 18 }}>{loaner.body}</p> : null}
              </div>
              <div className="grid cols-2" style={{ gap: 20 }}>
                {loaner.facts.map((x) => (<div key={x.title}><h3 style={{ fontSize: 18, marginBottom: 8 }}>{x.title}</h3><p className="muted">{x.body}</p></div>))}
              </div>
            </div>
          </section>
        ) : null}
        {f.heading ? (
          <section className="section" id="gec-1008d">
            <div className="wrap">
              <div className="product-top">
                {f.gallery.length ? <Gallery label={`${f.heading} photos`} images={f.gallery} /> : null}
                <div>
                  {f.eyebrow ? <p className="eyebrow">{f.eyebrow}</p> : null}
                  <h2 className="h2">{f.heading}</h2>
                  {f.body.map((p, i) => (<p key={i} style={{ fontSize: 18, marginBottom: i < f.body.length - 1 ? 16 : undefined }}>{p}</p>))}
                  {f.note ? <p className="offered"><TextWithLinks text={f.note} /></p> : null}
                  {f.sheet ? <Pdf {...f.sheet} /> : null}
                </div>
              </div>
              {f.columns.length ? (
                <div className="feature-cols" style={{ marginTop: 48 }}>
                  {f.columns.map((c) => (
                    <div key={c.title}><h3>{c.title}</h3><ul className="checks">{c.items.map((i) => (<li key={i}>{i}</li>))}</ul></div>
                  ))}
                </div>
              ) : null}
            </div>
          </section>
        ) : null}
        {cta.title ? (
          <section className="section">
            <div className="wrap cta-band">
              <div style={{ maxWidth: "36em" }}>
                <h2 className="h2" style={{ fontSize: 34, marginBottom: 10 }}>{cta.title}</h2>
                {cta.body ? <p style={{ fontSize: 18 }}>{cta.body}</p> : null}
              </div>
              <Link href={quoteHref(rebuildQuote)} className="btn">{cta.button}</Link>
            </div>
          </section>
        ) : null}
      </main>
      <SiteFooter />
    </>
  );
}
