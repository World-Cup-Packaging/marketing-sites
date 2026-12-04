import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { seedCaseStudies, seedFor, seedProducts } from "./seed";
import type { CaseStudy, Company, Product, QuoteRequest } from "./types";

export type { CaseStudy, Company, Product, QuoteRequest, Spec } from "./types";

// The sites read from Supabase when these two settings are present
// (set them in Vercel > Project > Settings > Environment Variables).
// Without them, the sites fall back to the starter content in seed.ts.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

let client: SupabaseClient | null = null;
function db(): SupabaseClient | null {
  if (!url || !key) return null;
  client ??= createClient(url, key, { auth: { persistSession: false } });
  return client;
}

export function supabaseConnected(): boolean {
  return db() !== null;
}

export async function getProducts(company: Company): Promise<Product[]> {
  const c = db();
  if (!c) return seedFor(seedProducts, company);
  const { data, error } = await c
    .from("products")
    .select("*")
    .eq("company", company)
    .eq("published", true)
    .order("sort_order");
  if (error) {
    console.error("Supabase products error, using starter content:", error.message);
    return seedFor(seedProducts, company);
  }
  return (data ?? []) as Product[];
}

export async function getProduct(company: Company, slug: string): Promise<Product | null> {
  const all = await getProducts(company);
  return all.find((p) => p.slug === slug) ?? null;
}

export async function getCaseStudies(company: Company): Promise<CaseStudy[]> {
  const c = db();
  if (!c) return seedFor(seedCaseStudies, company);
  const { data, error } = await c
    .from("case_studies")
    .select("*")
    .eq("company", company)
    .eq("published", true)
    .order("sort_order");
  if (error) {
    console.error("Supabase case studies error, using starter content:", error.message);
    return seedFor(seedCaseStudies, company);
  }
  return (data ?? []) as CaseStudy[];
}

// Saves a quote request. Returns true when it was stored.
export async function saveQuoteRequest(q: QuoteRequest): Promise<boolean> {
  const c = db();
  if (!c) {
    console.log("Quote request (Supabase not connected yet):", JSON.stringify(q));
    return true;
  }
  const { error } = await c.from("quote_requests").insert(q);
  if (error) {
    console.error("Could not save quote request:", error.message);
    return false;
  }
  return true;
}
