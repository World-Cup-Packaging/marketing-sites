import type { Metadata } from "next";
import { Footer, Header, PageHero, QuoteSection } from "@sites/ui";
import { site } from "@/site.config";
import { submitQuote } from "../actions";

export const metadata: Metadata = { title: "Get a quote", description: "Get a co-packing quote from World Contract Packagers.", alternates: { canonical: "/contact" } };

export default function Contact() {
  return (
    <>
      <Header site={site} current="/contact" />
      <main id="main">
        <PageHero crumb="Get a quote" title="Get a co-packing quote" />
        <QuoteSection site={site} title="Tell us about your product" action={submitQuote}
          body={<>We will reply with questions or a quote, and you are welcome to visit the plant. Or visit us at {site.address.street}, {site.address.city}, {site.address.region}.</>} />
      </main>
      <Footer site={site} />
    </>
  );
}
