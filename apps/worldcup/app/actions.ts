"use server";
import { handleQuote, type QuoteState } from "@sites/ui";
import { site } from "@/site.config";

export async function submitQuote(_prev: QuoteState, data: FormData): Promise<QuoteState> {
  return handleQuote(site.company, site.quoteFields, data);
}
