import Link from "next/link";
import { getCaseStudies } from "@sites/data";
import { FactsBar, Footer, Header, Hero, MediaFrame, Placeholder, QuoteSection } from "@sites/ui";
import { ConveyorAnimation } from "@/components/ConveyorAnimation";
import { site } from "@/site.config";
import { submitQuote } from "./actions";

export const revalidate = 3600;

const steps = [
  ["Your product arrives", "Bulk product delivered to our plant and held in cold or dry storage."],
  ["We fill and seal", "Portioned into your cups with printed or plain foil lids or tamper-evident film."],
  ["We pack it out", "Shrink sleeves, labels, multi-packs and display cases, cased and palletized."],
  ["It ships", "Straight to your distributor, or held in our warehouse for fulfillment."],
];
const products = ["BBQ sauce", "Salad dressings", "Condiments", "Dips", "Frostings", "Caramel and chocolate sauces", "Powder drink mixes", "Cereals", "Cookies", "Dry products"];

export default async function Home() {
  const cases = await getCaseStudies("wcp");
  const c = cases[0];
  return (
    <>
      <Header site={site} />
      <main id="main">
        <Hero
          eyebrow="Food co-packing · South Beloit, Illinois"
          title="You make it. We cup it, seal it and ship it."
          body="Portion cup filling for food brands, from a trade-show sample run to millions of cups for national distribution. No equipment to buy, no line to staff."
          actions={<>
            <Link href="/contact" className="btn btn-primary">Get a co-packing quote</Link>
            <Link href="/#how" className="btn btn-ghost">How it works</Link>
          </>}
          media={<MediaFrame tag="Video of our packing room goes here" caption="[Swap in a real clip of a production run, with no customer brands shown]"><ConveyorAnimation /></MediaFrame>}
        />
        <section id="quality" style={{ scrollMarginTop: 96 }}>
          <FactsBar items={[
            { big: "Since 2005", small: "Co-packing on our own machines" },
            { big: "1/3 to 80 oz", small: "Cups, bowls and canisters" },
            { big: "Cold fills", small: "Plus cold and temperature-controlled storage" },
            { big: "[Certifications]", small: "[Current food safety, organic and kosher certificates]" },
          ]} />
        </section>

        <section id="how" className="section">
          <div className="wrap">
            <p className="eyebrow">How it works</p>
            <h2 className="h2">Send us your product in bulk. Get it back retail-ready.</h2>
            <div className="grid cols-4 mt-40">
              {steps.map(([t, b], i) => (<div key={t} className="card flat"><span className="step-num">{i + 1}</span><h3>{t}</h3><p className="muted">{b}</p></div>))}
            </div>
          </div>
        </section>

        <section className="section tint">
          <div className="wrap">
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: 16, marginBottom: 32 }}>
              <h2 className="h2" style={{ marginBottom: 0 }}>What we can do for you</h2>
              <Link href="/services" style={{ fontWeight: 600 }}>All services and materials</Link>
            </div>
            <div className="grid cols-3">
              <div className="card flat"><h3>Containers</h3><p className="muted">Portion control cups from 1/3 to 80 oz, paperboard cups, plastic bowls, bottles, canisters and soup cups.</p></div>
              <div className="card flat"><h3>Sealing and labeling</h3><p className="muted">Printed and plain foil lids, non-foil lidding, tamper-evident film seals, shrink sleeves and over-wrap labels.</p></div>
              <div className="card flat"><h3>Storage and fulfillment</h3><p className="muted">Cold and temperature-controlled storage, warehousing and fulfillment programs.</p></div>
            </div>
            <div className="chips mt-40"><b style={{ marginRight: 6 }}>Products we fill:</b>{products.map((p) => <span key={p} className="chip">{p}</span>)}</div>
          </div>
        </section>

        <section className="section">
          <div className="wrap split">
            {c ? (
              <article className="card" style={{ background: "var(--ink)", color: "#fff", border: 0, padding: 36, gap: 12 }}>
                <span className="tag" style={{ color: "var(--accent-on-dark)" }}>Case study · {c.industry}</span>
                <h3 style={{ fontSize: 26, lineHeight: 1.2 }}>{c.title}</h3>
                <p style={{ color: "var(--on-dark-muted)" }}>{c.body}</p>
                <p className="small" style={{ color: "var(--on-dark-muted)" }}>{c.result}</p>
              </article>
            ) : <Placeholder label="Case study" />}
            <div>
              <p className="eyebrow">Any run size</p>
              <h2 className="h2">Testing a new product or shipping millions</h2>
              <p className="lead">Small runs for market tests and trade shows, or steady production for national distribution. Same team, same plant.</p>
            </div>
          </div>
        </section>

        <section id="plant" className="section deep">
          <div className="wrap split">
            <div>
              <p className="eyebrow">Our plant</p>
              <h2 className="h2">We run the machines our sister company builds</h2>
              <p className="lead" style={{ marginBottom: 14 }}>Our fillers are built next door by World Cup Packaging, so when a run needs a change part or an adjustment, the people who designed the machine are a short walk away.</p>
              <p className="lead" style={{ marginBottom: 24 }}>[Coming soon: our robotic pack-out line, which stacks and palletizes cups automatically.]</p>
              <Link href="/contact" className="btn btn-ghost">Schedule a plant visit</Link>
            </div>
            <div className="grid cols-2" style={{ gap: 16, gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
              <Placeholder label="Photo: packing room" />
              <Placeholder label="Photo: filler running" />
              <Placeholder label="Video: robot palletizing line, once it's running" style={{ gridColumn: "1 / -1" }} />
            </div>
          </div>
        </section>

        <QuoteSection site={site} title="Get a co-packing quote" action={submitQuote}
          body="Tell us about your product and run. We will reply with questions or a quote, and you are welcome to visit the plant." />
      </main>
      <Footer site={site} />
    </>
  );
}
