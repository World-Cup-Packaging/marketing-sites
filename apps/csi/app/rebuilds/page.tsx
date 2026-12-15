import type { Metadata } from "next";
import Link from "next/link";
import { BeforeAfter, Footer, Gallery, Header, JsonLd, PageHero, quoteHref } from "@sites/ui";
import { site } from "@/site.config";
import { breadcrumbJsonLd, pageMeta, serviceJsonLd } from "@/lib/seo";

const rebuildsDescription = "Rebuilds of winders, bag machines and other plastics converting equipment: new wear parts, updated controls and safety, back to work for a fraction of the cost of new.";

export const metadata: Metadata = pageMeta({
  title: "Machine rebuilds and upgrades",
  description: rebuildsDescription,
  path: "/rebuilds",
  image: { src: "/images/rebuild-gec124-after.webp", alt: "GEC dual turret winder after a CSI rebuild" },
});

const steps = [
  ["Inspect", "We look at your machine, in your plant or ours, and tell you what it needs."],
  ["Strip and rebuild", "Worn parts are replaced or re-made, and the machine is cleaned and repainted."],
  ["Upgrade", "Controls and safety are brought up to today's standards."],
  ["Back to work", "It ships back ready to run, with parts and service from the same team."],
];

type Shot = { src: string; alt: string };
const shot = (file: string, alt: string): Shot => ({ src: `/images/${file}.webp`, alt });

const sets: { title: string; views: { label: string; before: Shot; after: Shot }[] }[] = [
  {
    title: "GEC dual turret winder",
    views: [
      { label: "Front", before: shot("rebuild-gec124-before", "GEC dual turret winder before rebuild, front"), after: shot("rebuild-gec124-after", "GEC dual turret winder after rebuild, front") },
      { label: "Rear", before: shot("rebuild-gec124-rear-before", "GEC dual turret winder before rebuild, rear"), after: shot("rebuild-gec124-rear-after", "GEC dual turret winder after rebuild, rear") },
    ],
  },
  {
    title: "GEC 1008 winder",
    views: [
      { label: "Front", before: shot("rebuild-gec1008-before", "GEC 1008 winder before rebuild"), after: shot("rebuild-gec1008-after", "GEC 1008 winder after rebuild") },
    ],
  },
  {
    title: "Bag separator",
    views: [
      { label: "Front", before: shot("rebuild-separator-before", "Bag separator before rebuild, front"), after: shot("rebuild-separator-after", "Bag separator after rebuild, front") },
      { label: "Rear", before: shot("rebuild-separator-rear-before", "Bag separator before rebuild, rear"), after: shot("rebuild-separator-rear-after", "Bag separator after rebuild, rear") },
    ],
  },
];

const rebuildQuote = { need: "A rebuild or upgrade" };

const subpages = [
  { title: "Winders", body: "Complete tear-downs to drive-only rebuilds, GEC, Sano and more.", href: "/rebuilds/winders" },
  { title: "Bag machines", body: "Servo conversions and upgrades for Gloucester, J&C, Samtech, Gamma and CSI.", href: "/rebuilds/bag-machines" },
  { title: "Separators", body: "Older separators brought back to like-new.", href: "/rebuilds/separators" },
  { title: "Controls only", body: "New controls installed in your plant, typically in 3 to 4 weeks.", href: "/rebuilds/controls" },
  { title: "Loaner Program", body: "Run a free loaner while we rebuild yours.", href: "/rebuilds/loaner-program" },
];

const services = [
  {
    title: "Winder rebuilds",
    body: "Any level of rebuild, from a complete tear-down to drive systems only, upgraded to today's standards and backed by a new warranty. Typical rebuilds add AC sensorless vector drives, Allen-Bradley PLC controls with a color touchscreen, pneumatically controlled taper tension and more.",
    note: "Past rebuilds include GEC 1008, GEC 123 and GEC 318 dual turret winders, CMD, Cooper and Sano winders.",
    sheet: { href: "/spec-sheets/csi-winder-rebuilding-services.pdf", title: "Winder rebuilding services" },
  },
  {
    title: "On-site control upgrades",
    body: "Own a larger winder that needs new electrical controls? We upgrade the control system in your plant, without the cost and time of shipping the machine out. We do this for GEC, Sano, Filmaster and Black Clausen winders, and can look at others.",
    note: "Typical turnaround: 3 to 4 weeks.",
  },
  {
    title: "Bag machine rebuilds",
    body: "Improve the performance and safety of older bag machines, from a full servo replacement of a hydraulic system to a simple upgrade. We rebuild inline shuttle, bottom seal, sideweld and wicketer machines from Gloucester, J&C, Samtech, Gamma and others.",
    note: "You get cleaner running, more accurate bag length, a 1-year or manufacturer's warranty and 24/7 online manuals and troubleshooting.",
    sheet: { href: "/spec-sheets/csi-bag-machine-rebuilding-services.pdf", title: "Bag machine rebuilding services" },
  },
  {
    title: "Older CSI bag machines",
    body: "For first and second generation CSI bag machines we offer migration packages. Package 1 is all new electronics. Package 2 is all new electronics and gear boxes.",
    note: "Our suggestion: modernize one machine now, then keep the old parts as spares for your other machines.",
  },
];

const gec1008 = {
  electrical: ["Latest ABB AC drives with load cell feedback", "Allen-Bradley PLC", "No custom component cards (100% digital)", "12\" color touchscreen", "Full Ethernet communication", "Remote serviceability", "New sensors, switches, slip rings and static transfer system", "Auto transfer, forward and reverse", "Electronic taper tension"],
  mechanical: ["New pneumatic components (valves, gauges, actuators, tubing, rodless cylinders)", "New bearings, motors and belts", "Gearboxes refurbished or replaced as needed", "Idler rolls polished, nip rollers resurfaced, enclosures refurbished", "New paint", "Full inspection of wear parts (chucks, air shafts, bowed rolls, pulleys, gears)"],
  safety: ["Updated front photo eye curtain", "Rear safety guard", "Nip kick-out switch", "Emergency pull cord", "Low-torque manual transfers", "Tailstock engagement check"],
  options: ["UL certification", "Shaftless winding configuration", "Multilingual displays", "High speed package up to 1,000 FPM"],
};

function Pdf({ href, title }: { href: string; title: string }) {
  return (
    <a className="doc-link" href={href} target="_blank" rel="noopener">
      <span className="doc-icon" aria-hidden="true">PDF</span>
      <span><b>{title}</b><small>Download the PDF</small></span>
    </a>
  );
}

export default function Rebuilds() {
  return (
    <>
      <Header site={site} current="/rebuilds" quote={rebuildQuote} />
      <main id="main">
        <JsonLd data={breadcrumbJsonLd([{ name: "Rebuilds", path: "/rebuilds" }])} />
        <JsonLd data={serviceJsonLd({ name: "Machine rebuilds and upgrades", description: rebuildsDescription, path: "/rebuilds", image: "/images/rebuild-gec124-after.webp" })} />
        <PageHero crumb="Rebuilds" title="Same machine. Years more life." body="Rebuilding a proven machine often costs far less than buying new. We rebuild CSI equipment and other makes." />
        <section className="section">
          <div className="wrap grid cols-4">
            {steps.map(([t, b], i) => (<div key={t} className="card flat"><span className="step-num">{i + 1}</span><h3>{t}</h3><p className="muted">{b}</p></div>))}
          </div>
        </section>
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <h2 className="h2" style={{ fontSize: 30, marginBottom: 20 }}>Rebuild services</h2>
            <div className="grid cols-3">
              {subpages.map((x) => (<Link key={x.href} href={x.href} className="card"><div className="card-body"><h3>{x.title}</h3><p className="muted">{x.body}</p><span className="more">Learn more</span></div></Link>))}
            </div>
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
                  <div style={{ display: "grid", gap: 20 }}>
                    {r.views.map((v) => (
                      <BeforeAfter key={v.label} before={v.before} after={v.after} caption={r.views.length > 1 ? `${v.label} view` : undefined} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <p className="eyebrow">What we rebuild</p>
            <h2 className="h2" style={{ marginBottom: 32 }}>Rebuilds, upgrades and migrations</h2>
            <div className="grid cols-2" style={{ gap: 24 }}>
              {services.map((x) => (
                <div key={x.title} className="card flat">
                  <h3>{x.title}</h3>
                  <p>{x.body}</p>
                  <p className="muted">{x.note}</p>
                  {x.sheet ? <Pdf {...x.sheet} /> : null}
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section tint" id="loaner">
          <div className="wrap split" style={{ alignItems: "start" }}>
            <div>
              <p className="eyebrow">Rebuilding Loaner Program</p>
              <h2 className="h2">Keep running while we rebuild yours</h2>
              <p style={{ fontSize: 18 }}>Lease a loaner winder or bag machine for free while we refurbish your older machine, so your production floor stays up and running.</p>
            </div>
            <div className="grid cols-2" style={{ gap: 20 }}>
              <div><h3 style={{ fontSize: 18, marginBottom: 8 }}>8 to 12 weeks</h3><p className="muted">Typical turnaround once we have your machine and a purchase order.</p></div>
              <div><h3 style={{ fontSize: 18, marginBottom: 8 }}>No loaner fee</h3><p className="muted">You cover round-trip shipping, set-up and any damage to the loaner. Timing depends on loaner availability.</p></div>
            </div>
          </div>
        </section>
        <section className="section" id="gec-1008d">
          <div className="wrap">
            <div className="product-top">
              <Gallery label="GEC 1008D rebuild photos" images={[
                { src: "/images/rebuild-gec1008d-cutout.webp", alt: "GEC 1008D winder after a full CSI rebuild", caption: "GEC 1008D after a CSI rebuild" },
                { src: "/images/rebuild-gec1008-after.webp", alt: "GEC 1008 winder after rebuild in the CSI shop", caption: "After: in the CSI shop" },
                { src: "/images/rebuild-gec1008-before.webp", alt: "GEC 1008 winder before rebuild", caption: "Before: as it arrived" },
                { src: "/images/rebuild-gec1008-rear-before.webp", alt: "GEC 1008 winder before rebuild, rear", caption: "Before: rear view" },
              ]} />
              <div>
                <p className="eyebrow">Featured rebuild</p>
                <h2 className="h2">GEC 1008D winder rebuild</h2>
                <p style={{ fontSize: 18, marginBottom: 16 }}>Extend the life of your GEC 1008D. CSI has rebuilt older plastics machinery to like-new condition for almost 20 years, upgrading every electrical and mechanical component to today&apos;s standards.</p>
                <p style={{ fontSize: 18 }}>A new controls package and a large color touchscreen give operators training videos, manuals, electrical schematics, troubleshooting screens, recipe storage, trending and all calibration in one place.</p>
                <p className="offered">Every rebuild comes with a full 1-year or manufacturer&apos;s warranty on all components. Prefer new? See the <Link href="/machines/dual-turret-winder-3011d">Model 3011D</Link>, the upgraded alternative to a 1008D.</p>
                <Pdf href="/spec-sheets/csi-gec-1008d-rebuild.pdf" title="GEC 1008D rebuild spec sheet" />
              </div>
            </div>
            <div className="feature-cols" style={{ marginTop: 48 }}>
              {([["Electrical", gec1008.electrical], ["Mechanical", gec1008.mechanical], ["Safety", gec1008.safety], ["Options", gec1008.options]] as const).map(([t, items]) => (
                <div key={t}><h3>{t}</h3><ul className="checks">{items.map((i) => (<li key={i}>{i}</li>))}</ul></div>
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
            <Link href={quoteHref(rebuildQuote)} className="btn">Get a quote</Link>
          </div>
        </section>
      </main>
      <Footer site={site} />
    </>
  );
}
