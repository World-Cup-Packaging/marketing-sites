"use server";
import { handleQuote, type QuoteState } from "@/ui";
import { site } from "@/site.config";

export async function submitQuote(_prev: QuoteState, data: FormData): Promise<QuoteState> {
  return handleQuote(site.legalName, site.quoteFields, data);
}
