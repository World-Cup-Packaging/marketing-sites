import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { PageHero, QuoteSection, readPrefill } from "@sites/ui";
import { site } from "@/site.config";
import { pageMeta } from "@/lib/seo";
import { submitQuote } from "../actions";

export const metadata: Metadata = pageMeta({
  title: "Get a quote",
  description: `Get a quote from Converting Systems Inc. on a new winder, bag machine or separator, a rebuild, parts or service. Or call ${site.phone}.`,
  path: "/contact",
});

export default async function Contact({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const defaults = readPrefill(await searchParams, site.quoteFields);
  return (
    <>
      <SiteHeader current="/contact" />
      <main id="main">
        <PageHero crumb="Get a quote" title="Tell us about your line" />
        <QuoteSection site={site} title={Object.keys(defaults).length ? "We filled in what we could" : "A few quick answers"} action={submitQuote} defaults={defaults}
          body={<>A salesperson will call you to talk it through. Or visit us at {site.address.street}, {site.address.city}, {site.address.region}.</>} />
      </main>
      <SiteFooter />
    </>
  );
}
