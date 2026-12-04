import Link from "next/link";
import { getCaseStudies } from "@sites/data";
import { BeforeAfter, FactsBar, Footer, Header, Hero, MediaFrame, Placeholder, QuoteSection } from "@sites/ui";
import { WinderAnimation } from "@/components/WinderAnimation";
import { site } from "@/site.config";
import { submitQuote } from "./actions";

export const revalidate = 3600;

const industries = ["Blown film", "Cast film", "Packaging", "Converting", "Printing", "Steel"];
const placeholderCases = [
  { slug: "a", industry: "[Blown film · Rebuild]", title: "[Case study one: the problem in one line]", body: "[What we rebuilt or built, and why it beat buying new]", result: "[Result]" },
  { slug: "b", industry: "[Packaging · New winder]", title: "[Case study two: the problem in one line]", body: "[What we customized for them]", result: "[Result]" },
  { slug: "c", industry: "[Industry · Parts]", title: "[Case study three: a part nobody else could make]", body: "[How we reverse engineered it]", result: "[Result]" },
];

export default async function Home() {
  const cases = await getCaseStudies("csi");
  const shown = cases.length ? cases : placeholderCases;
  return (
    <>
      <Header site={site} />
      <main id="main">
        <Hero
          eyebrow="American-made plastics machinery"
          title="Winders and bag machines that earn their keep."
          body="New machines built to your line, rebuilds that put older equipment back to work, and the hard-to-find parts that keep it all running."
          actions={<>
            <Link href="/contact" className="btn btn-primary">Get a quote</Link>
            <Link href="/rebuilds" className="btn btn-ghost">See a rebuild</Link>
          </>}
          media={<MediaFrame tag="Winder video goes here" caption="Roll change with the fly knife, sped up. [Swap in the real clip]"><WinderAnimation /></MediaFrame>}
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
                <Placeholder label="Photo: new winder" />
                <div className="card-body"><h3>New machines</h3><p className="muted">Winders, coreless winders, bag machines and separators, built to your spec.</p><span className="more">See new machines</span></div>
              </Link>
              <Link href="/rebuilds" className="card">
                <Placeholder label="Photo: machine mid-rebuild" />
                <div className="card-body"><h3>Rebuilds and upgrades</h3><p className="muted">Bring older CSI and other makes up to today&apos;s standards for a fraction of new.</p><span className="more">See before and after</span></div>
              </Link>
              <div id="parts" className="card" style={{ scrollMarginTop: 96 }}>
                <Placeholder label="Photo: machined parts on a bench" />
                <div className="card-body"><h3>CSI-Parts</h3><p className="muted">Replacement parts, plus reverse engineering and fabrication of custom and hard-to-find parts.</p><Link href="/contact" className="more">Ask about a part</Link></div>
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
            <BeforeAfter before="Before photo: worn machine as it arrived" after="After photo: same machine, rebuilt and repainted" />
          </div>
        </section>

        <section id="cases" className="section">
          <div className="wrap">
            <p className="eyebrow">Case studies</p>
            <h2 className="h2">Proof from the plant floor</h2>
            <div className="grid cols-3 mt-40">
              {shown.map((c) => (
                <article key={c.slug} className="card flat">
                  <span className="tag">{c.industry}</span>
                  <h3 style={{ lineHeight: 1.2 }}>{c.title}</h3>
                  <p className="muted">{c.body}</p>
                  <p className="small muted" style={{ marginTop: "auto" }}>{c.result}</p>
                </article>
              ))}
            </div>
            <div className="chips mt-40"><b style={{ marginRight: 6 }}>Industries we serve:</b>{industries.map((i) => <span key={i} className="chip">{i}</span>)}</div>
          </div>
        </section>

        <section id="about" className="section tint">
          <div className="wrap split">
            <Placeholder label="Photo: CSI shop and team" style={{ minHeight: 320 }} />
            <div>
              <p className="eyebrow">Service</p>
              <h2 className="h2">We keep your line running</h2>
              <p className="lead" style={{ marginBottom: 24 }}>Already run CSI equipment? Soon you will be able to log in to see your machines, parts lists and manuals, and order parts without the phone tag.</p>
              <Link href="/login" className="btn btn-outline">Customer login</Link>
            </div>
          </div>
        </section>

        <QuoteSection site={site} title="Tell us about your line" action={submitQuote} body="A few quick answers and we will call you to talk it through." />
      </main>
      <Footer site={site} />
    </>
  );
}
