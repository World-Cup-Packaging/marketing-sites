import type { Metadata } from "next";
import Link from "next/link";
import { getProducts } from "@sites/data";
import { Footer, Header, PageHero, Placeholder } from "@sites/ui";
import { site } from "@/site.config";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Machines",
  description: "Rotary and in-line cup filling and sealing machines from World Cup Packaging. Every machine is a base model we tailor to your product, cup and speed.",
  alternates: { canonical: "/machines" },
};

const options = [
  ["Filling", "Piston, auger, volumetric and gravity fillers. Multi-head and vibratory scales. Viscous product fillers. Jacketed hoppers and level controls."],
  ["Sealing", "Pre-cut lids or roll-stock film. Tamper-evident seals. Date coding with ink-jet coders."],
  ["Handling", "Side-fed hoppers and bulk feeds, conveyors, labelers and pack-out tables."],
  ["Controls and safety", "Touchscreen HMI with production tracking, safety curtains, pressure mats and temperature control."],
];

export default async function Machines() {
  const products = await getProducts("worldcup");
  const groups = Array.from(new Set(products.map((p) => p.category)));
  return (
    <>
      <Header site={site} current="/machines" />
      <main id="main">
        <PageHero crumb="Machines" title="Pick a starting point. We build the rest around you."
          body="Every World Cup machine below is a base model. Almost every one we ship gets changed for the customer's product, cup and floor space." />
        <section className="section" style={{ paddingTop: 48 }}>
          <div className="wrap">
            <nav className="filters" aria-label="Machine types">
              {groups.map((g) => (<a key={g} className="filter" href={`#${g.toLowerCase()}`}>{g}</a>))}
            </nav>
            {groups.map((g) => (
              <div key={g} id={g.toLowerCase()} style={{ marginBottom: 48, scrollMarginTop: 96 }}>
                <h2 className="h2" style={{ fontSize: 30 }}>{g} machines</h2>
                <div className="grid cols-4">
                  {products.filter((p) => p.category === g).map((p) => (
                    <Link key={p.slug} href={`/machines/${p.slug}`} className="card">
                      <Placeholder label={`Photo: ${p.name}`} />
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
              <h2 className="h2">Options we add to any base machine</h2>
              <p className="lead">Tell us your product and your goal. Our sales engineer pulls the right pieces together, from the filler head to the pack-out table.</p>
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
              <p style={{ fontSize: 18 }}>Tell us what you fill, your cup size and your speed. We will call you with a recommendation.</p>
            </div>
            <Link href="/contact" className="btn">Get a quote</Link>
          </div>
        </section>
      </main>
      <Footer site={site} />
    </>
  );
}
