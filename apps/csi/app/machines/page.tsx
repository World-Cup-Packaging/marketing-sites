import type { Metadata } from "next";
import Link from "next/link";
import { getProducts } from "@sites/data";
import { Footer, Header, PageHero, Photo, Placeholder } from "@sites/ui";
import { site } from "@/site.config";
import { photos } from "@/lib/photos";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "New machines",
  description: "New winders, coreless winders, bag machines and separators from Converting Systems, built to your film, roll size and line.",
  alternates: { canonical: "/machines" },
};

const options = [
  ["Built to your film", "Blown and cast film, for packaging, converting and printing lines."],
  ["Upgrades", "Controls and safety options brought up to today's standards."],
  ["Parts and service", "Replacement and custom parts through CSI-Parts, from the team that built the machine."],
  ["Rebuild instead", "Have an older machine? A rebuild can cost far less than new."],
];


export default async function Machines() {
  const products = await getProducts("csi");
  const groups = Array.from(new Set(products.map((p) => p.category)));
  return (
    <>
      <Header site={site} current="/machines" />
      <main id="main">
        <PageHero crumb="New machines" title="Plastics machinery, built to your line."
          body="Every CSI machine is built to order for the customer's film, roll size and floor." />
        <section className="section" style={{ paddingTop: 48 }}>
          <div className="wrap">
            <nav className="filters" aria-label="Machine types">
              {groups.map((g) => (<a key={g} className="filter" href={`#${g.toLowerCase()}`}>{g}</a>))}
            </nav>
            {groups.map((g) => (
              <div key={g} id={g.toLowerCase()} style={{ marginBottom: 48, scrollMarginTop: 96 }}>
                <h2 className="h2" style={{ fontSize: 30 }}>{g}</h2>
                <div className="grid cols-4">
                  {products.filter((p) => p.category === g).map((p) => (
                    <Link key={p.slug} href={`/machines/${p.slug}`} className="card">
                      {photos[p.slug] ? <Photo src={photos[p.slug].src} alt={photos[p.slug].alt} /> : <Placeholder label={`Photo: ${p.name}`} />}
                      <div className="card-body">
                        <span className="tag">{p.category}</span>
                        <h3>{p.name}</h3>
                        <p className="muted">{p.summary}</p>
                        <span className="more">View details</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="section tint">
          <div className="wrap split" style={{ alignItems: "start" }}>
            <div>
              <p className="eyebrow">Make it yours</p>
              <h2 className="h2">What comes with a CSI machine</h2>
              <p className="lead">Tell us your product and your goal. We will put together the right machine and options for your line.</p>
            </div>
            <div className="grid cols-2" style={{ gap: 20 }}>
              {options.map(([t, b]) => (<div key={t}><h3 style={{ fontSize: 18, marginBottom: 8 }}>{t}</h3><p className="muted">{b}</p></div>))}
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap cta-band">
            <div style={{ maxWidth: "36em" }}>
              <h2 className="h2" style={{ fontSize: 34, marginBottom: 10 }}>Not sure which one fits?</h2>
              <p style={{ fontSize: 18 }}>Tell us about your line and what you need it to do. We will call you with a recommendation.</p>
            </div>
            <Link href="/contact" className="btn">Get a quote</Link>
          </div>
        </section>
      </main>
      <Footer site={site} />
    </>
  );
}
