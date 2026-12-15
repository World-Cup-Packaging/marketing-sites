import type { Metadata } from "next";
import Link from "next/link";
import { getCaseStudies } from "@sites/data";
import { Banner, BeforeAfter, FactsBar, Photo, QuoteSection } from "@sites/ui";
import { getBannerSlides, getHome } from "@sites/content/csi";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { site } from "@/site.config";
import { submitQuote } from "./actions";

export const revalidate = 60;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

// Everything below the banner comes from the editor's "Homepage" (or packages/content/src/csi/home.ts).
export default async function Home() {
  const [cases, bannerSlides, home] = await Promise.all([getCaseStudies("csi"), getBannerSlides(), getHome()]);
  const { intro, rebuild, service } = home;
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Banner slides={bannerSlides} label="Converting Systems Inc." />
        {home.facts.length ? <FactsBar items={home.facts} /> : null}

        {intro.heading || intro.cards.length ? (
          <section className="section">
            <div className="wrap">
              {intro.eyebrow ? <p className="eyebrow">{intro.eyebrow}</p> : null}
              {intro.heading ? <h2 className="h2">{intro.heading}</h2> : null}
              {intro.body ? <p className="lead">{intro.body}</p> : null}
              {intro.cards.length ? (
                <div className="grid cols-3 mt-40">
                  {intro.cards.map((c) => (
                    <Link key={c.title} href={c.href} className="card">
                      {c.image && c.contain ? (
                        <div className="ph" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}><img src={c.image.src} alt={c.image.alt} style={{ width: "80%", height: "auto" }} /></div>
                      ) : c.image ? (
                        <Photo src={c.image.src} alt={c.image.alt} />
                      ) : null}
                      <div className="card-body"><h3>{c.title}</h3>{c.body ? <p className="muted">{c.body}</p> : null}<span className="more">{c.linkLabel}</span></div>
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          </section>
        ) : null}

        {rebuild.heading ? (
          <section className="section dark">
            <div className="wrap split">
              <div>
                {rebuild.eyebrow ? <p className="eyebrow">{rebuild.eyebrow}</p> : null}
                <h2 className="h2">{rebuild.heading}</h2>
                {rebuild.body ? <p className="lead" style={{ marginBottom: 24 }}>{rebuild.body}</p> : null}
                {rebuild.button ? <Link href={rebuild.button.href} className="btn btn-ghost">{rebuild.button.label}</Link> : null}
              </div>
              {rebuild.before && rebuild.after ? <BeforeAfter before={rebuild.before} after={rebuild.after} caption={rebuild.caption} /> : null}
            </div>
          </section>
        ) : null}

        <section id="cases" className="section">
          <div className="wrap">
            {home.cases.eyebrow ? <p className="eyebrow">{home.cases.eyebrow}</p> : null}
            {home.cases.heading ? <h2 className="h2">{home.cases.heading}</h2> : null}
            {cases.length ? <div className="grid cols-3 mt-40">
              {cases.map((c) => (
                <article key={c.slug} className="card flat">
                  <span className="tag">{c.industry}</span>
                  <h3 style={{ lineHeight: 1.2 }}>{c.title}</h3>
                  <p className="muted">{c.body}</p>
                  <p className="small muted" style={{ marginTop: "auto" }}>{c.result}</p>
                </article>
              ))}
            </div> : home.cases.emptyText ? <p className="lead">{home.cases.emptyText}</p> : null}
            {home.cases.industries.length ? (
              <div className="chips mt-40">
                {home.cases.industriesLabel ? <b style={{ marginRight: 6 }}>{home.cases.industriesLabel}</b> : null}
                {home.cases.industries.map((i) => <Link key={i.href} href={i.href} className="chip">{i.label}</Link>)}
              </div>
            ) : null}
          </div>
        </section>

        {service.heading ? (
          <section id="about" className="section tint">
            <div className="wrap split">
              {service.image ? <Photo src={service.image.src} alt={service.image.alt} /> : <div />}
              <div>
                {service.eyebrow ? <p className="eyebrow">{service.eyebrow}</p> : null}
                <h2 className="h2">{service.heading}</h2>
                {service.body ? <p className="lead" style={{ marginBottom: 24 }}>{service.body}</p> : null}
                {service.buttons.length ? (
                  <div className="btn-row">
                    {service.buttons.map((b, i) => <Link key={b.href} href={b.href} className={`btn ${i === 0 ? "btn-primary" : "btn-outline"}`}>{b.label}</Link>)}
                  </div>
                ) : null}
              </div>
            </div>
          </section>
        ) : null}

        <QuoteSection site={site} title={home.quote.title || "Tell us about your line"} action={submitQuote} body={home.quote.body} />
      </main>
      <SiteFooter />
    </>
  );
}
