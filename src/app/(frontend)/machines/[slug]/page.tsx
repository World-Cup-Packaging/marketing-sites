import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery, JsonLd, PageHero, quoteHref } from "@/ui";
import { Needs } from "@/components/ContentView";
import { machineQuote } from "@/lib/quote";
import { site } from "@/site.config";
import { absolute, breadcrumbJsonLd, orgId, pageMeta } from "@/lib/seo";
import { alsoBuilt, familySlug, getCategories, getCategory, getMachine, getMachines, type Category, type Machine } from "@/content";

export const revalidate = 3600; // a publish refreshes it at once (hooks/revalidate.ts)

export async function generateStaticParams() {
  const [machines, categories] = await Promise.all([getMachines(), getCategories()]);
  return [...machines.map((m) => ({ slug: m.slug })), ...categories.map((c) => ({ slug: c.slug }))];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const c = await getCategory(slug);
  if (c) return pageMeta({ title: c.name, description: c.summary || c.intro[0] || site.description, path: `/machines/${c.slug}`, image: c.gallery?.[0] ?? c.image, seo: c.seo });
  const m = await getMachine(slug);
  if (!m) return {};
  return pageMeta({
    title: m.model ? `${m.name}, ${m.model}` : m.name,
    description: `${m.summary} American-made by Converting Systems Inc.`.length <= 160 ? `${m.summary} American-made by Converting Systems Inc.` : m.summary || `${m.name} from Converting Systems Inc.`,
    path: `/machines/${m.slug}`,
    image: m.images[0],
    seo: m.seo,
  });
}

function SpecTable({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <table className="specs"><tbody>
      {rows.map((s) => (<tr key={s.label}><th scope="row">{s.label}</th><td>{s.value}</td></tr>))}
    </tbody></table>
  );
}

function SheetLink({ sheet }: { sheet: { href: string; title: string } }) {
  return (
    <a className="doc-link" href={sheet.href} target="_blank" rel="noopener" download>
      <span className="doc-icon" aria-hidden="true">PDF</span>
      <span><b>Download the spec sheet</b><small>{sheet.title} (PDF)</small></span>
    </a>
  );
}

export default async function MachinePage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const cat = await getCategory(slug);
  if (cat) return <CategoryView c={cat} />;
  const m = await getMachine(slug);
  if (!m) notFound();
  const quote = machineQuote(m);
  const related = (await Promise.all(m.related.map(getMachine))).filter((r): r is Machine => Boolean(r));
  const lists = [
    { title: "Standard features", items: m.standard },
    { title: "Options", items: m.options },
    { title: "Safety", items: m.safety },
  ].filter((l) => l.items.length);

  return (
    <>
      <SiteHeader current="/machines" quote={quote} />
      <main id="main">
        <JsonLd data={{
          "@context": "https://schema.org", "@type": "Product",
          "@id": absolute(`/machines/${m.slug}#product`), url: absolute(`/machines/${m.slug}`),
          name: `${m.name} ${m.model}`.trim(), ...(m.model ? { model: m.model, mpn: m.model.replace(/^Model\s+/i, "") } : {}),
          description: m.intro.join(" ") || m.summary,
          category: m.type, image: m.images.map((i) => absolute(i.src)),
          brand: { "@type": "Brand", name: site.name }, manufacturer: { "@id": orgId },
          countryOfOrigin: "US",
          additionalProperty: [...m.specs, ...m.footprint].map((s) => ({ "@type": "PropertyValue", name: s.label, value: s.value })),
          ...(m.sheet ? { subjectOf: { "@type": "DigitalDocument", name: m.sheet.title, encodingFormat: "application/pdf", url: absolute(m.sheet.href) } } : {}),
        }} />
        <JsonLd data={breadcrumbJsonLd([{ name: "New machines", path: "/machines" }, { name: m.model || m.name, path: `/machines/${m.slug}` }])} />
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
                  <Link href={quoteHref(quote)} className="btn btn-primary">Get a quote</Link>
                  <a href={site.phoneHref} className="btn btn-outline">Call {site.phone}</a>
                </div>
                {m.sheet ? <SheetLink sheet={m.sheet} /> : null}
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
            <Link href={quoteHref(quote)} className="btn">Get a quote</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function MachineCard({ m }: { m: Machine }) {
  return (
    <Link href={`/machines/${m.slug}`} className="card">
      <img className="photo contain" src={m.images[0].src} alt={m.images[0].alt} loading="lazy" style={{ aspectRatio: "4 / 3" }} />
      <div className="card-body">
        <span className="tag">{m.type}</span>
        <h3>{m.name}</h3>
        <p style={{ fontWeight: 600, color: "var(--accent-text)", margin: 0 }}>{m.model}</p>
        <p className="muted">{m.summary}</p>
        <span className="more">Specs and photos</span>
      </div>
    </Link>
  );
}

/** A machine type page, e.g. Dual Turret Winders, listing its models. */
async function CategoryView({ c }: { c: Category }) {
  const models = (await Promise.all(c.models.map(getMachine))).filter((m): m is Machine => Boolean(m));
  const also = alsoBuilt.filter((a) => c.also?.includes(a.name));
  const machineType = models[0]?.type ?? (c.slug === "cantilevered-torque-winders" ? "Cantilevered torque winder" : c.slug === "unwinders" ? "Unwinder" : undefined);
  const quote = { need: "A new machine", ...(machineType ? { machine: machineType } : {}), message: `I'd like to ask about ${c.name.toLowerCase()}.` };
  return (
    <>
      <SiteHeader current="/machines" quote={quote} />
      <main id="main">
        <JsonLd data={breadcrumbJsonLd([{ name: "New machines", path: "/machines" }, { name: c.name, path: `/machines/${c.slug}` }])} />
        <PageHero crumb={`New machines / ${c.eyebrow === "New machines" ? c.name : `${c.eyebrow} / ${c.name}`}`} title={c.name} body={c.summary} />
        <section className="section" style={{ paddingBottom: 40 }}>
          <div className={`wrap${c.image || c.gallery?.length ? " product-top" : ""}`}>
            {c.gallery?.length || c.image ? <Gallery images={c.gallery?.length ? c.gallery : [c.image!]} label={`${c.name} photos`} /> : null}
            <div style={{ maxWidth: "44em" }}>
              {c.intro.map((p) => (<p key={p.slice(0, 30)} style={{ fontSize: 18, marginBottom: 16 }}>{p}</p>))}
              <div className="btn-row" style={{ marginTop: 12 }}>
                <Link href={quoteHref(quote)} className="btn btn-primary">Get a quote</Link>
                <a href={site.phoneHref} className="btn btn-outline">Call {site.phone}</a>
              </div>
            </div>
          </div>
        </section>
        {models.length || also.length ? (
          <section className="section" style={{ paddingTop: 0 }}>
            <div className="wrap grid cols-3">
              {models.map((m) => (<MachineCard key={m.slug} m={m} />))}
              {also.map((a) => (
                <Link key={a.name} href={quoteHref({ need: "A new machine", machine: models[0]?.type ?? "Other", message: `I'd like specs on the ${a.name}, ${a.model}.` })} className="card">
                  <img className="photo contain" src={a.image.src} alt={a.image.alt} loading="lazy" style={{ aspectRatio: "4 / 3" }} />
                  <div className="card-body"><span className="tag">Also built</span><h3>{a.name}</h3><p style={{ fontWeight: 600, color: "var(--accent-text)", margin: 0 }}>{a.model}</p><p className="muted">Ask us for specs on this model.</p><span className="more">Ask about it</span></div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
        {c.subcategories?.length ? (
          <section className="section" style={{ paddingTop: 0 }}>
            <div className="wrap grid cols-3">
              {c.subcategories.map((sc) => (
                <Link key={sc.href} href={sc.href} className="card">
                  {sc.image ? <img className="photo contain" src={sc.image} alt="" loading="lazy" style={{ aspectRatio: "4 / 3" }} /> : null}
                  <div className="card-body"><h3>{sc.title}</h3><p className="muted">{sc.body}</p><span className="more">See {sc.title.toLowerCase()}</span></div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
        {c.needs?.length ? <section className="section" style={{ paddingTop: 0 }}><div className="wrap"><Needs items={c.needs} /></div></section> : null}
      </main>
      <SiteFooter />
    </>
  );
}
