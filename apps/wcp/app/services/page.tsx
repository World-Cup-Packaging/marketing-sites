import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header, PageHero } from "@sites/ui";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Services and materials",
  description: "Co-packing services from World Contract Packagers: portion cup filling, cold fills, foil and film sealing, labeling, multi-packs, display cases, cold storage, warehousing and fulfillment.",
  alternates: { canonical: "/services" },
};

const groups: [string, string[]][] = [
  ["What we fill", ["Liquids", "Dry products", "Cold fills", "BBQ sauce", "Salad dressings", "Condiments", "Frostings", "Dips", "Powder drink mixes", "Cereals", "Caramel and chocolate sauces"]],
  ["Containers", ["Portion control cups, 1/3 to 80 oz", "Paperboard cups", "Plastic bowls, bottles and canisters", "Soup cups"]],
  ["Sealing and labeling", ["Printed and plain foil lidding", "Non-foil lidding", "Tamper-evident film seals", "Shrink sleeves", "Shrink film over-wrap labeling"]],
  ["Packing and logistics", ["Multi-packs", "Display cases", "Cold and temperature-controlled storage", "Warehousing", "Fulfillment programs"]],
];

export default function Services() {
  return (
    <>
      <Header site={site} current="/services" />
      <main id="main">
        <PageHero crumb="Services" title="Turnkey co-packing for food brands" body="Whether it's a small run for market testing or millions for national distribution. Options not listed here are available on request." />
        <section className="section">
          <div className="wrap grid cols-2">
            {groups.map(([title, items]) => (
              <div key={title} className="card flat">
                <h2 style={{ fontSize: 24 }}>{title}</h2>
                <ul style={{ margin: 0, paddingLeft: 20 }} className="muted">{items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>
        <section className="section">
          <div className="wrap cta-band">
            <div style={{ maxWidth: "36em" }}>
              <h2 className="h2" style={{ fontSize: 34, marginBottom: 10 }}>Have a product to pack?</h2>
              <p style={{ fontSize: 18 }}>Tell us the product, container and run size. We will reply with questions or a quote.</p>
            </div>
            <Link href="/contact" className="btn">Get a quote</Link>
          </div>
        </section>
      </main>
      <Footer site={site} />
    </>
  );
}
