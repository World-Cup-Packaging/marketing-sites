import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import Link from "next/link";
import { JsonLd, PageHero } from "@/ui";

import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";
import { alsoBuilt, familySlug, getAllSheets, getFamilies, getMachines } from "@/content";

export const revalidate = 3600; // a publish refreshes it at once (hooks/revalidate.ts)

export const metadata: Metadata = pageMeta({
  title: "New winders, bag machines and separators",
  description: "Dual and single turret winders, budget and coreless winders, bag machines and bag separators from Converting Systems Inc., with full specs and spec sheets.",
  path: "/machines",
});

const options = [
  ["Built to your film", "Blown and cast film, for packaging, converting and printing lines."],
  ["New or rebuilt", "Most models are also offered as a complete rebuild of your older machine, with a loaner to keep you running."],
  ["Parts and service", "Replacement and custom parts through CSI-Parts, from the team that built the machine."],
  ["1-year warranty", "Or the manufacturer's warranty on purchased components."],
];

export default async function Machines() {
  const [machines, families, allSheets] = await Promise.all([getMachines(), getFamilies(), getAllSheets()]);
  return (
    <>
      <SiteHeader current="/machines" />
      <main id="main">
        <JsonLd data={breadcrumbJsonLd([{ name: "New machines", path: "/machines" }])} />
        <PageHero crumb="New machines" title="Plastics machinery, built to your line."
          body="Winders, bag machines and separators, each built to order for the customer's film, roll size and floor. Pick a machine to see photos, full specs and its spec sheet." />
        <section className="section" style={{ paddingTop: 48 }}>
          <div className="wrap">
            <nav className="filters" aria-label="Machine types">
              {families.map((f) => (<a key={f} className="filter" href={`#${familySlug(f)}`}>{f}</a>))}
              <a className="filter" href="#spec-sheets">Spec sheets</a>
            </nav>
            {families.map((f) => (
              <div key={f} id={familySlug(f)} style={{ marginBottom: 56, scrollMarginTop: 96 }}>
                <h2 className="h2" style={{ fontSize: 30 }}>{f}</h2>
                <div className="grid cols-3">
                  {machines.filter((m) => m.family === f).map((m) => (
                    <Link key={m.slug} href={`/machines/${m.slug}`} className="card">
                      <img className="photo contain" src={m.images[0].src} alt={m.images[0].alt} loading="lazy" style={{ aspectRatio: "4 / 3" }} />
                      <div className="card-body">
                        <span className="tag">{m.type}</span>
                        <h3>{m.name}</h3>
                        <p style={{ fontWeight: 600, color: "var(--accent-text)", margin: 0 }}>{m.model}</p>
                        <p className="muted">{m.summary}</p>
                        <span className="more">Specs and photos{m.images.length > 1 ? ` (${m.images.length})` : ""}</span>
                      </div>
                    </Link>
                  ))}
                  {f === "Winders" ? alsoBuilt.map((a) => (
                    <Link key={a.name} href={a.href} className="card">
                      <img className="photo contain" src={a.image.src} alt={a.image.alt} loading="lazy" style={{ aspectRatio: "4 / 3" }} />
                      <div className="card-body">
                        <span className="tag">Also built</span>
                        <h3>{a.name}</h3>
                        <p style={{ fontWeight: 600, color: "var(--accent-text)", margin: 0 }}>{a.model}</p>
                        <p className="muted">Ask us for specs on this model.</p>
                        <span className="more">Ask about it</span>
                      </div>
                    </Link>
                  )) : null}
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="section tint" id="spec-sheets" style={{ scrollMarginTop: 80 }}>
          <div className="wrap">
            <p className="eyebrow">Downloads</p>
            <h2 className="h2">Spec sheets</h2>
            <p className="lead" style={{ marginBottom: 32 }}>CSI&apos;s printable spec sheets, as PDFs.</p>
            <div className="grid cols-3" style={{ gap: 14 }}>
              {allSheets.map((s) => (
                <a key={s.href} className="doc-link" href={s.href} target="_blank" rel="noopener">
                  <span className="doc-icon" aria-hidden="true">PDF</span>
                  <span><b>{s.title}</b><small>{s.group}</small></span>
                </a>
              ))}
            </div>
          </div>
        </section>
        <section className="section">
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
      <SiteFooter />
    </>
  );
}
