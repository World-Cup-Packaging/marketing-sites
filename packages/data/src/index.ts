import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { cmsFileUrl, cmsFind, cmsParagraphs } from "./cms";
import { seedCaseStudies, seedFor, seedProducts } from "./seed";
import type { CaseStudy, Company, Product, QuoteRequest } from "./types";

export type { CaseStudy, Company, Product, QuoteRequest, Spec } from "./types";
export { CMS_REFRESH_SECONDS, cmsConnected, cmsFileUrl, cmsFind, cmsLines, cmsParagraphs, cmsUrl } from "./cms";
export { seedCaseStudies, seedProducts } from "./seed";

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

type CmsMedia = { url?: string | null } | number | null | undefined;
type CmsMachine = {
  slug: string; name: string; family?: string | null; summary?: string | null; intro?: string | null;
  specs?: { label: string; value: string }[] | null; images?: { image?: CmsMedia }[] | null; sortOrder?: number | null;
};
type CmsCaseStudy = { slug: string; industry?: string | null; title: string; body?: string | null; result?: string | null; sortOrder?: number | null };

// Content comes from the editor (CMS) first, then Supabase, then the starter content in code.
export async function getProducts(company: Company): Promise<Product[]> {
  const fromCms = await cmsFind<CmsMachine>("machines", company);
  if (fromCms?.length) {
    return fromCms.map((m) => {
      const img = m.images?.[0]?.image;
      return {
        company, slug: m.slug, name: m.name, category: m.family ?? "", summary: m.summary ?? "",
        details: cmsParagraphs(m.intro).join("\n\n"), specs: m.specs ?? [],
        image_url: img && typeof img === "object" ? cmsFileUrl(img.url) || null : null,
        sort_order: m.sortOrder ?? 100, published: true,
      };
    });
  }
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
  const fromCms = await cmsFind<CmsCaseStudy>("case-studies", company);
  if (fromCms?.length) {
    return fromCms.map((s) => ({
      company, slug: s.slug, industry: s.industry ?? "", title: s.title, body: s.body ?? "",
      result: s.result ?? "", sort_order: s.sortOrder ?? 100, published: true,
    }));
  }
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
