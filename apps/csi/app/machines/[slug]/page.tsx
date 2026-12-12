import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Gallery, Header, JsonLd } from "@sites/ui";
import { site } from "@/site.config";
import { familySlug, getMachine, machines, type Machine } from "@/lib/catalog";

export const dynamicParams = false;

export function generateStaticParams() {
  return machines.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const m = getMachine((await params).slug);
  if (!m) return {};
  const title = `${m.name}, ${m.model}`;
  return {
    title,
    description: `${m.model} ${m.type.toLowerCase()} from Converting Systems Inc. ${m.summary}`,
    alternates: { canonical: `/machines/${m.slug}` },
    openGraph: { title, description: m.summary, images: [{ url: m.images[0].src, alt: m.images[0].alt }] },
  };
}

function SpecTable({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <table className="specs"><tbody>
      {rows.map((s) => (<tr key={s.label}><th scope="row">{s.label}</th><td>{s.value}</td></tr>))}
    </tbody></table>
  );
}

function SheetLink({ m }: { m: Machine }) {
  return (
    <a className="doc-link" href={m.sheet.href} target="_blank" rel="noopener" download>
      <span className="doc-icon" aria-hidden="true">PDF</span>
      <span><b>Download the spec sheet</b><small>{m.sheet.title} (PDF)</small></span>
    </a>
  );
}

export default async function MachinePage({ params }: { params: Promise<{ slug: string }> }) {
  const m = getMachine((await params).slug);
  if (!m) notFound();
  const related = m.related.map(getMachine).filter((r): r is Machine => Boolean(r));
  const lists = [
    { title: "Standard features", items: m.standard },
    { title: "Options", items: m.options },
    { title: "Safety", items: m.safety },
  ].filter((l) => l.items.length);

  return (
    <>
      <Header site={site} current="/machines" />
      <main id="main">
        <JsonLd data={{
          "@context": "https://schema.org", "@type": "Product",
          name: `${m.name} ${m.model}`, model: m.model, description: m.intro.join(" "),
          category: m.type, image: m.images.map((i) => `${site.url}${i.src}`),
          brand: { "@type": "Brand", name: site.name }, manufacturer: { "@type": "Organization", name: site.legalName },
          additionalProperty: [...m.specs, ...m.footprint].map((s) => ({ "@type": "PropertyValue", name: s.label, value: s.value })),
        }} />
        <section className="section" style={{ paddingTop: 32 }}>
          <div className="wrap">
            <p className="crumbs on-light" style={{ marginBottom: 24 }}>
              <a href="/">Home</a> / <a href="/machines">New machines</a> / <a href={`/machines#${familySlug(m.family)}`}>{m.family}</a> / {m.model}
            </p>
            <div className="product-top">
              <Gallery images={m.images} label={`${m.name} photos`} />
              <div>
                <p className="eyebrow">{m.type}</p>
                <h1 className="h2" style={{ fontSize: "clamp(32px, 4vw, 46px)", marginBottom: 6 }}>{m.name}</h1>
                <p style={{ fontSize: 20, fontWeight: 600, color: "var(--accent-text)", marginBottom: 18 }}>{m.model}</p>
                <p className="lead" style={{ marginBottom: 0 }}>{m.summary}</p>
                <div className="key-specs">
                  {m.keySpecs.map((k) => (<div key={k.small}><b>{k.big}</b><span>{k.small}</span></div>))}
                </div>
                <div className="btn-row" style={{ marginBottom: 20 }}>
                  <Link href="/contact" className="btn btn-primary">Get a quote</Link>
                  <a href={site.phoneHref} className="btn btn-outline">Call {site.phone}</a>
                </div>
                <SheetLink m={m} />
                <p className="muted" style={{ fontSize: 14, marginTop: 16 }}>Every machine is quoted to order for your film, roll size and line, so we don&apos;t post prices.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section tint">
          <div className="wrap split" style={{ alignItems: "start" }}>
            <div>
              <p className="eyebrow">Overview</p>
              <h2 className="h2">About the {m.model}</h2>
              {m.intro.map((p) => (<p key={p.slice(0, 24)} style={{ fontSize: 18, marginBottom: 16 }}>{p}</p>))}
              <p className="offered">{m.offeredAs}</p>
            </div>
            <div>
              <h2 className="h2" style={{ fontSize: 28 }}>Specifications</h2>
              <SpecTable rows={m.specs} />
              <h3 style={{ fontSize: 20, margin: "32px 0 8px" }}>Footprint</h3>
              <SpecTable rows={m.footprint} />
              {m.footprintNote ? <p className="muted" style={{ fontSize: 14, marginTop: 10 }}>{m.footprintNote}</p> : null}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <p className="eyebrow">Features</p>
            <h2 className="h2" style={{ marginBottom: 32 }}>What comes with it</h2>
            <div className="feature-cols">
              {lists.map((l) => (
                <div key={l.title}>
                  <h3>{l.title}</h3>
                  <ul className="checks">{l.items.map((i) => (<li key={i}>{i}</li>))}</ul>
                </div>
              ))}
            </div>
            <p className="muted" style={{ marginTop: 32 }}>
              Need parts for this machine? Search <a href="https://www.csi-parts.com" target="_blank" rel="noopener">CSI-Parts.com</a> or call {site.phone}.
            </p>
          </div>
        </section>

        {related.length ? (
          <section className="section tint">
            <div className="wrap">
              <h2 className="h2" style={{ fontSize: 30, marginBottom: 24 }}>Related machines</h2>
              <div className="grid cols-3">
                {related.map((r) => (
                  <Link key={r.slug} href={`/machines/${r.slug}`} className="card">
                    <img className="photo contain" src={r.images[0].src} alt={r.images[0].alt} loading="lazy" style={{ aspectRatio: "4 / 3" }} />
                    <div className="card-body">
                      <span className="tag">{r.type}</span>
                      <h3>{r.name}</h3>
                      <p className="muted">{r.model}</p>
                      <span className="more">View details</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="section">
          <div className="wrap cta-band">
            <div style={{ maxWidth: "36em" }}>
              <h2 className="h2" style={{ fontSize: 34, marginBottom: 10 }}>Want a quote on the {m.model}?</h2>
              <p style={{ fontSize: 18 }}>Tell us your film, roll size and line. We will call you back with the right setup and options.</p>
            </div>
            <Link href="/contact" className="btn">Get a quote</Link>
          </div>
        </section>
      </main>
      <Footer site={site} />
    </>
  );
}
