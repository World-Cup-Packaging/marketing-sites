import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, getProducts } from "@sites/data";
import { Footer, Header, JsonLd, PageHero, Placeholder } from "@sites/ui";
import { site } from "@/site.config";

export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getProducts("worldcup")).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await getProduct("worldcup", (await params).slug);
  if (!p) return {};
  return { title: p.name, description: `${p.name}: ${p.summary} Built to order in South Beloit, Illinois.`, alternates: { canonical: `/machines/${p.slug}` } };
}

export default async function MachinePage({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getProduct("worldcup", (await params).slug);
  if (!p) notFound();
  return (
    <>
      <Header site={site} current="/machines" />
      <main id="main">
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.details, category: `${p.category} cup filling machine`, brand: { "@type": "Brand", name: site.name }, manufacturer: { "@type": "Organization", name: site.legalName } }} />
        <PageHero crumb={p.name} title={p.name} body={p.summary} />
        <section className="section">
          <div className="wrap split" style={{ alignItems: "start" }}>
            <Placeholder label={`Photo or video: ${p.name}`} style={{ minHeight: 380 }} />
            <div>
              <p className="lead" style={{ marginBottom: 24 }}>{p.details}</p>
              {p.specs.length ? (
                <table className="specs"><tbody>
                  {p.specs.map((s) => (<tr key={s.label}><th scope="row">{s.label}</th><td>{s.value}</td></tr>))}
                </tbody></table>
              ) : null}
              <p className="muted" style={{ margin: "24px 0" }}>Almost every machine is customized: fillers, sealing, conveyors, controls and safety options are fitted to your product. We do not post prices because each one is built to order.</p>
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
