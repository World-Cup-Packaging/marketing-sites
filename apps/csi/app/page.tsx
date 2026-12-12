import Link from "next/link";
import { getCaseStudies } from "@sites/data";
import { Banner, BeforeAfter, FactsBar, Footer, Header, Hero, MediaFrame, Photo, QuoteSection, quoteHref } from "@sites/ui";
import { bannerSlides } from "@/lib/banner";
import { site } from "@/site.config";
import { submitQuote } from "./actions";

export const revalidate = 3600;

const industries = [["Blown film", "/industries/blown-film"], ["Paper", "/industries/paper"], ["Non-woven", "/industries/non-woven"]];

export default async function Home() {
  const cases = await getCaseStudies("csi");
  return (
    <>
      <Header site={site} />
      <main id="main">
        <Banner slides={bannerSlides} label="CSI news and offers" />
        <Hero
          eyebrow="American-made plastics machinery"
          title="Winders and bag machines that earn their keep."
          body="New machines built to your line, rebuilds that put older equipment back to work, and the hard-to-find parts that keep it all running."
          actions={<>
            <Link href="/contact" className="btn btn-primary">Get a quote</Link>
            <Link href="/rebuilds" className="btn btn-ghost">See a rebuild</Link>
          </>}
          media={<MediaFrame caption="A dual turret winder after a full CSI rebuild: new controls, safety guarding and paint."><Photo src="/images/rebuild-gec124-after.webp" alt="Rebuilt dual turret winder in CSI blue and white with a touchscreen control cabinet" eager /></MediaFrame>}
        />
        <FactsBar items={[
          { big: "New machines", small: "Winders, bag machines, separators" },
          { big: "Rebuilds", small: "Older machines brought up to date" },
          { big: "CSI-Parts", small: "Custom and hard-to-find parts" },
          { big: "US and overseas", small: "Machines running worldwide" },
        ]} />

        <section className="section">
          <div className="wrap">
            <p className="eyebrow">One source for your film line</p>
            <h2 className="h2">The machine you need, without every bell and whistle you don&apos;t</h2>
            <p className="lead">Most of what we build is changed for the customer&apos;s film, roll size and floor. You get dependable equipment and a price that pays back.</p>
            <div className="grid cols-3 mt-40">
              <Link href="/machines" className="card">
                <Photo src="/images/bag-machine-clamshell-guard.webp" alt="New CSI bag machine with clear clamshell safety guard" />
                <div className="card-body"><h3>New machines</h3><p className="muted">Winders, coreless winders, bag machines and separators, built to your spec.</p><span className="more">See new machines</span></div>
              </Link>
              <Link href="/rebuilds" className="card">
                <Photo src="/images/rebuild-separator-before.webp" alt="Worn separator as it arrived at CSI for rebuilding" />
                <div className="card-body"><h3>Rebuilds and upgrades</h3><p className="muted">Bring older CSI and other makes up to today&apos;s standards for a fraction of new.</p><span className="more">See before and after</span></div>
              </Link>
              <div id="parts" className="card" style={{ scrollMarginTop: 96 }}>
                <div className="ph" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}><img src="/brand/csi-parts-logo.png" alt="CSI-Parts, a division of Converting Systems Inc." style={{ width: "80%", height: "auto" }} /></div>
                <div className="card-body"><h3>CSI-Parts</h3><p className="muted">Replacement parts, plus reverse engineering and fabrication of custom and hard-to-find parts.</p><Link href="/parts" className="more">See CSI-Parts</Link></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section dark">
          <div className="wrap split">
            <div>
              <p className="eyebrow">Rebuilds</p>
              <h2 className="h2">Same machine. Years more life.</h2>
              <p className="lead" style={{ marginBottom: 24 }}>We strip it down, replace what&apos;s worn, update the controls and safety, and send it back ready to run.</p>
              <Link href="/rebuilds" className="btn btn-ghost">How rebuilds work</Link>
            </div>
            <BeforeAfter
              before={{ src: "/images/rebuild-separator-before.webp", alt: "Bag separator as it arrived: worn green paint and old controls" }}
              after={{ src: "/images/rebuild-separator-after.webp", alt: "The same separator after a CSI rebuild, repainted with new controls and guarding" }}
              caption="Bag separator, before and after a CSI rebuild."
            />
          </div>
        </section>

        <section id="cases" className="section">
          <div className="wrap">
            <p className="eyebrow">Case studies</p>
            <h2 className="h2">Proof from the plant floor</h2>
            {cases.length ? <div className="grid cols-3 mt-40">
              {cases.map((c) => (
                <article key={c.slug} className="card flat">
                  <span className="tag">{c.industry}</span>
                  <h3 style={{ lineHeight: 1.2 }}>{c.title}</h3>
                  <p className="muted">{c.body}</p>
                  <p className="small muted" style={{ marginTop: "auto" }}>{c.result}</p>
                </article>
              ))}
            </div> : <p className="lead">Blown and cast film, packaging, converting and printing plants across the US and overseas run CSI machines.</p>}
            <div className="chips mt-40"><b style={{ marginRight: 6 }}>Industries we serve:</b>{industries.map(([i, href]) => <Link key={i} href={href} className="chip">{i}</Link>)}</div>
          </div>
        </section>

        <section id="about" className="section tint">
          <div className="wrap split">
            <Photo src="/images/rebuild-gec1008-after.webp" alt="A rebuilt winder on the CSI shop floor" />
            <div>
              <p className="eyebrow">Service</p>
              <h2 className="h2">We keep your line running</h2>
              <p className="lead" style={{ marginBottom: 24 }}>Already run CSI equipment? Soon you will be able to log in to see your machines, parts lists and manuals, and order parts without the phone tag.</p>
              <div className="btn-row"><Link href="/service" className="btn btn-primary">Our service</Link><Link href="/login" className="btn btn-outline">Customer login</Link></div>
            </div>
          </div>
        </section>

        <QuoteSection site={site} title="Tell us about your line" action={submitQuote} body="A few quick answers and we will call you to talk it through." />
      </main>
      <Footer site={site} />
    </>
  );
}
