import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, getProducts } from "@sites/data";
import { Footer, Header, JsonLd, PageHero, Photo, Placeholder } from "@sites/ui";
import { site } from "@/site.config";
import { photos } from "@/lib/photos";

export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getProducts("csi")).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await getProduct("csi", (await params).slug);
  if (!p) return {};
  return { title: p.name, description: `${p.name}: ${p.summary} Built to order by Converting Systems Inc.`, alternates: { canonical: `/machines/${p.slug}` } };
}

export default async function MachinePage({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getProduct("csi", (await params).slug);
  if (!p) notFound();
  return (
    <>
      <Header site={site} current="/machines" />
      <main id="main">
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.details, category: "Plastics converting machinery", brand: { "@type": "Brand", name: site.name }, manufacturer: { "@type": "Organization", name: site.legalName } }} />
        <PageHero crumb={p.name} title={p.name} body={p.summary} />
        <section className="section">
          <div className="wrap split" style={{ alignItems: "start" }}>
            {photos[p.slug] ? <Photo src={photos[p.slug].src} alt={photos[p.slug].alt} eager /> : <Placeholder label={`Photo or video: ${p.name}`} style={{ minHeight: 380 }} />}
            <div>
              <p className="lead" style={{ marginBottom: 24 }}>{p.details}</p>
              {p.specs.length ? (
                <table className="specs"><tbody>
                  {p.specs.map((s) => (<tr key={s.label}><th scope="row">{s.label}</th><td>{s.value}</td></tr>))}
                </tbody></table>
              ) : null}
              <p className="muted" style={{ margin: "24px 0" }}>Every machine is built to order for your film, roll size and line. We do not post prices because each one is built to order.</p>
              <div className="btn-row">
                <Link href="/contact" className="btn btn-primary">Ask about the {p.name}</Link>
                <Link href="/machines" className="btn btn-outline">All machines</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer site={site} />
    </>
  );
}
