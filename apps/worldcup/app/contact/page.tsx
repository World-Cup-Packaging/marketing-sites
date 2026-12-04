import type { Metadata } from "next";
import { Footer, Header, PageHero, QuoteSection } from "@sites/ui";
import { site } from "@/site.config";
import { submitQuote } from "../actions";

export const metadata: Metadata = { title: "Get a quote", description: "Tell World Cup Packaging what you need to fill and a salesperson will call you.", alternates: { canonical: "/contact" } };

export default function Contact() {
  return (
    <>
      <Header site={site} current="/contact" />
      <main id="main">
        <PageHero crumb="Get a quote" title="Tell us what you need to fill" />
        <QuoteSection site={site} title="Three quick answers" action={submitQuote}
          body={<>A salesperson will call you to talk it through. Or visit us at {site.address.street}, {site.address.city}, {site.address.region}.</>} />
      </main>
      <Footer site={site} />
    </>
  );
}
