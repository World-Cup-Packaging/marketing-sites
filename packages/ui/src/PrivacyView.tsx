import { privacyPolicy } from "@sites/data";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { PageHero } from "./Hero";
import type { SiteConfig } from "./types";

/** The /privacy page for sites that aren't on the editor yet (World Cup, World Contract).
 *  CSI's privacy page lives in its editable pages instead. Wording: packages/data/src/privacy.ts. */
export function PrivacyView({ site, formAsks }: { site: SiteConfig; formAsks: string }) {
  const p = privacyPolicy({ name: site.name, legalName: site.legalName, url: site.url, phone: site.phone, email: site.email, address: site.address, formAsks });
  return (
    <>
      <Header site={site} />
      <main id="main">
        <PageHero crumb={p.title} title={p.title} body={`${p.summary} Last updated ${p.updated}.`} />
        {p.sections.map((s, i) => (
          <section key={s.heading} className="section" style={{ paddingTop: i === 0 ? 56 : 0, paddingBottom: 32 }}>
            <div className="wrap" style={{ maxWidth: "52em" }}>
              <h2 className="h2" style={{ fontSize: 26, marginBottom: 14 }}>{s.heading}</h2>
              {s.body?.map((t) => (<p key={t.slice(0, 30)} style={{ fontSize: 17, marginBottom: 14 }}>{t}</p>))}
              {s.list ? <ul className="checks" style={{ marginTop: 4 }}>{s.list.map((x) => (<li key={x}>{x}</li>))}</ul> : null}
            </div>
          </section>
        ))}
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap" style={{ maxWidth: "52em" }}>
            <aside className="needs" aria-label="Still to review">
              <h3>Still to come from {site.name}</h3>
              <ul>{p.toReview.map((n) => (<li key={n}>{n}</li>))}</ul>
            </aside>
          </div>
        </section>
      </main>
      <Footer site={site} />
    </>
  );
}
