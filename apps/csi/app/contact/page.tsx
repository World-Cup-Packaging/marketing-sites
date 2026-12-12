import type { Metadata } from "next";
import { Footer, Header, PageHero, QuoteSection, readPrefill } from "@sites/ui";
import { site } from "@/site.config";
import { submitQuote } from "../actions";

export const metadata: Metadata = { title: "Get a quote", description: "Tell Converting Systems about your line and we will call you.", alternates: { canonical: "/contact" } };

export default async function Contact({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const defaults = readPrefill(await searchParams, site.quoteFields);
  return (
    <>
      <Header site={site} current="/contact" />
      <main id="main">
        <PageHero crumb="Get a quote" title="Tell us about your line" />
        <QuoteSection site={site} title={Object.keys(defaults).length ? "We filled in what we could" : "A few quick answers"} action={submitQuote} defaults={defaults}
          body={<>A salesperson will call you to talk it through. Or visit us at {site.address.street}, {site.address.city}, {site.address.region}.</>} />
      </main>
      <Footer site={site} />
    </>
  );
}
