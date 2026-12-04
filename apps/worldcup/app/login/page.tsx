import type { Metadata } from "next";
import { Footer, Header, PageHero } from "@sites/ui";
import { site } from "@/site.config";

export const metadata: Metadata = { title: "Customer login", robots: { index: false } };

export default function Login() {
  return (
    <>
      <Header site={site} />
      <main id="main">
        <PageHero crumb="Customer login" title="Customer portal coming soon" body="Soon you will be able to see your machines, parts lists, manuals and training videos here. Until then, call us for parts and service." />
        <section className="section"><div className="wrap"><a href={site.phoneHref} className="btn btn-primary">Call {site.phone}</a></div></section>
      </main>
      <Footer site={site} />
    </>
  );
}
