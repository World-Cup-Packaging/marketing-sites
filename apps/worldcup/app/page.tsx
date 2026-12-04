import Link from "next/link";
import { getCaseStudies, getProducts } from "@sites/data";
import { FactsBar, Footer, Header, Hero, MediaFrame, Placeholder, QuoteSection } from "@sites/ui";
import { RotaryAnimation } from "@/components/RotaryAnimation";
import { site } from "@/site.config";
import { submitQuote } from "./actions";

export const revalidate = 3600; // pick up edits made in Supabase within an hour

const fills = ["Dipping sauces", "Salsa", "Yogurt", "Desserts", "Salads", "Dressings", "Juices", "Cookie dough", "Caramel corn", "Candy", "Seeds", "Powders", "Pet food", "Putties and compounds"];

export default async function Home() {
  const [products, cases] = await Promise.all([getProducts("worldcup"), getCaseStudies("worldcup")]);
  const rotary = products.filter((p) => p.category === "Rotary");
  const inline = products.filter((p) => p.category === "In-line");
  return (
    <>
      <Header site={site} />
      <main id="main">
        <Hero
          eyebrow="American-made cup filling equipment · since 1992"
          title="Cup filling machines, built around your product."
          body="Start from a proven rotary or in-line machine. We tailor it to your cups, your product and the speed you need, then build it in South Beloit, Illinois."
          actions={<>
            <Link href="/contact" className="btn btn-primary">Get a quote</Link>
            <Link href="/machines" className="btn btn-ghost">See the machines</Link>
          </>}
          media={<MediaFrame tag="Trade-show video goes here" caption="Machine running at a trade show. [Swap in the real clip]"><RotaryAnimation /></MediaFrame>}
        />
        <FactsBar items={[
          { big: "Since 1992", small: "Building cup fillers in Illinois" },
          { big: "Made in USA", small: "Designed and built in South Beloit" },
          { big: "1 to 80 oz", small: "Cups, tubs and trays" },
          { big: "3 to 300", small: "Containers a minute" },
        ]} />

        <section id="how" className="section">
          <div className="wrap">
            <p className="eyebrow">Modular by design</p>
            <h2 className="h2">Almost every machine we ship is customized. That is the point.</h2>
            <p className="lead">You get the features your line will actually use, without paying for the ones it won&apos;t. Practical, reliable machines with a price that makes sense for a growing plant.</p>
            <div className="grid cols-3 mt-40">
              {[
                ["Start from a proven base", "Tabletop, semi-automatic and fully automatic rotary and in-line machines that fill and seal."],
                ["Fit it to your product", "Piston, auger, volumetric or gravity fillers, multi-head scales, a side-fed hopper, conveyors to your pack-out table, coders and labelers."],
                ["Built and supported here", "We build it in our own plant, and the same team handles your spare parts and service for the life of the machine."],
              ].map(([t, b], i) => (
                <div key={t} className="card flat"><span className="step-num">{i + 1}</span><h3>{t}</h3><p className="muted">{b}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="section tint">
          <div className="wrap">
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: 16, marginBottom: 32 }}>
              <h2 className="h2" style={{ marginBottom: 0 }}>Our machines</h2>
              <Link href="/machines" style={{ fontWeight: 600 }}>Compare all machines</Link>
            </div>
            <div className="grid cols-2">
              <Link href="/machines#rotary" className="card">
                <Placeholder label="Photo: rotary machine on the shop floor" />
                <div className="card-body">
                  <h3 style={{ fontSize: 26 }}>Rotary fillers</h3>
                  <p className="muted">8, 12 and 16 pocket machines, up to 40 indexes a minute. A compact footprint for one product line.</p>
                  <span className="tag">{rotary.map((p) => p.name.replace("Rotary ", "")).join(" · ")}</span>
                </div>
              </Link>
              <Link href="/machines#in-line" className="card">
                <Placeholder label="Photo: in-line machine" />
                <div className="card-body">
                  <h3 style={{ fontSize: 26 }}>In-line fillers</h3>
                  <p className="muted">2 to 8 lanes for higher volume, with fill and seal and clamshell options.</p>
                  <span className="tag">{inline.map((p) => p.name).join(" · ")}</span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap split">
            <div>
              <p className="eyebrow">Technology</p>
              <h2 className="h2">Push-button simple, or touchscreen smart</h2>
              <p className="lead">Run it with simple toggles, or add a touchscreen HMI that tracks your production numbers shift by shift. Add safety curtains, pressure mats and temperature control as your line grows.</p>
            </div>
            <Placeholder label="Photo or short clip: touchscreen HMI on a machine" style={{ minHeight: 300 }} />
          </div>
        </section>

        <section id="cases" className="section dark">
          <div className="wrap">
            <p className="eyebrow">Case studies</p>
            <h2 className="h2">Built for one plant, one product</h2>
            <div className="grid cols-3 mt-40">
              {cases.map((c) => (
                <article key={c.slug} className="card">
                  <span className="tag">{c.industry}</span>
                  <h3 style={{ lineHeight: 1.2 }}>{c.title}</h3>
                  <p className="muted">{c.body}</p>
                  <p className="small muted" style={{ marginTop: "auto" }}>{c.result}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap split" style={{ alignItems: "start" }}>
            <div>
              <h2 className="h2">Water-thin to thick and chunky</h2>
              <p className="lead">If it goes in a stackable cup, tub or tray, we have probably filled it.</p>
            </div>
            <div className="chips">{fills.map((f) => <span key={f} className="chip">{f}</span>)}</div>
          </div>
        </section>

        <section id="about" className="section tint">
          <div className="wrap split">
            <Placeholder label="Photo: our team and shop floor in South Beloit" style={{ minHeight: 340 }} />
            <div>
              <p className="eyebrow">Service and heritage</p>
              <h2 className="h2">Service from the people who built it</h2>
              <p className="lead" style={{ marginBottom: 14 }}>Bob Seay started building cup fillers in 1992. More than three decades later, the people who designed your machine are still the ones who answer when you call.</p>
              <p className="lead" style={{ marginBottom: 24 }}>Already own a World Cup machine? Log in for your parts lists, manuals and training videos.</p>
              <Link href="/login" className="btn btn-outline">Customer login</Link>
            </div>
          </div>
        </section>

        <QuoteSection site={site} title="Tell us what you need to fill" action={submitQuote}
          body="Three quick answers and a salesperson will call you to talk it through. No obligation, and no prices posted online because every machine is built to order." />
      </main>
      <Footer site={site} />
    </>
  );
}
