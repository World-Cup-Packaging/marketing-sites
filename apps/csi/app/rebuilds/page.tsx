import type { Metadata } from "next";
import Link from "next/link";
import { BeforeAfter, Footer, Header, PageHero } from "@sites/ui";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Rebuilds and upgrades",
  description: "Rebuilds of winders, bag machines and other plastics converting equipment: new wear parts, updated controls and safety, back to work for a fraction of the cost of new.",
  alternates: { canonical: "/rebuilds" },
};

const steps = [
  ["Inspect", "We look at your machine, in your plant or ours, and tell you what it needs."],
  ["Strip and rebuild", "Worn parts are replaced or re-made, and the machine is cleaned and repainted."],
  ["Upgrade", "Controls and safety are brought up to today's standards."],
  ["Back to work", "It ships back ready to run, with parts and service from the same team."],
];

const sets = [
  { title: "GEC dual turret winder", before: "/images/rebuild-gec124-before.webp", after: "/images/rebuild-gec124-after.webp" },
  { title: "GEC 1008 winder", before: "/images/rebuild-gec1008-before.webp", after: "/images/rebuild-gec1008-after.webp" },
  { title: "Bag separator", before: "/images/rebuild-separator-before.webp", after: "/images/rebuild-separator-after.webp" },
];

export default function Rebuilds() {
  return (
    <>
      <Header site={site} current="/rebuilds" />
      <main id="main">
        <PageHero crumb="Rebuilds" title="Same machine. Years more life." body="Rebuilding a proven machine often costs far less than buying new. We rebuild CSI equipment and other makes." />
        <section className="section">
          <div className="wrap grid cols-4">
            {steps.map(([t, b], i) => (<div key={t} className="card flat"><span className="step-num">{i + 1}</span><h3>{t}</h3><p className="muted">{b}</p></div>))}
          </div>
        </section>
        <section className="section dark">
          <div className="wrap">
            <p className="eyebrow">Before and after</p>
            <h2 className="h2">See the difference</h2>
            <p className="lead" style={{ marginBottom: 40 }}>Real machines we rebuilt, as they arrived and as they left.</p>
            <div className="grid cols-3">
              {sets.map((r) => (
                <div key={r.title}>
                  <h3 style={{ fontSize: 20, marginBottom: 12 }}>{r.title}</h3>
                  <BeforeAfter before={{ src: r.before, alt: `${r.title} before rebuild` }} after={{ src: r.after, alt: `${r.title} after rebuild` }} />
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap cta-band">
            <div style={{ maxWidth: "36em" }}>
              <h2 className="h2" style={{ fontSize: 34, marginBottom: 10 }}>Have a machine that needs work?</h2>
              <p style={{ fontSize: 18 }}>Tell us the make and model and what it does today. We will call you to talk it through.</p>
            </div>
            <Link href="/contact" className="btn">Get a quote</Link>
          </div>
        </section>
      </main>
      <Footer site={site} />
    </>
  );
}
