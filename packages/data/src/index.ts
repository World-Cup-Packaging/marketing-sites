import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { cmsFileUrl, cmsFind, cmsParagraphs } from "./cms";
import { seedCaseStudies, seedFor, seedProducts } from "./seed";
import type { CaseStudy, Company, Product, QuoteRequest } from "./types";

export type { CaseStudy, Company, Product, QuoteRequest, Spec } from "./types";
export { CMS_REFRESH_SECONDS, cmsConnected, cmsFileUrl, cmsFind, cmsLines, cmsParagraphs, cmsUrl } from "./cms";
export { seedCaseStudies, seedProducts } from "./seed";
export { privacyPolicy, PRIVACY_UPDATED, type PrivacyInput, type PrivacyPolicy, type PrivacySection } from "./privacy";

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

/**
 * Saves a quote request. Returns true when it was stored somewhere it will be seen.
 *
 * 1. The website editor's Inbox (when CMS_URL and QUOTE_INTAKE_SECRET are set):
 *    the editor saves it and emails it to the website's sales address.
 * 2. Otherwise the older Supabase table, if that's set up.
 * 3. Otherwise (a site not connected yet) it's only written to the server log.
 */
export async function saveQuoteRequest(q: QuoteRequest & { ipHash?: string; spamReason?: string }): Promise<boolean> {
  const intakeBase = (process.env.QUOTE_INTAKE_URL || process.env.CMS_URL)?.replace(/\/+$/, "");
  const secret = process.env.QUOTE_INTAKE_SECRET;
  if (intakeBase && secret) {
    try {
      const res = await fetch(`${intakeBase}/api/quote-intake`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-quote-secret": secret },
        body: JSON.stringify({
          company: q.company, name: q.name, companyName: q.company_name, contact: q.contact,
          answers: q.answers, message: q.message, page: q.page, ipHash: q.ipHash, spamReason: q.spamReason,
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(15_000),
      });
      if (res.ok) return true;
      console.error(`QUOTE REQUEST NOT SAVED: editor said ${res.status} ${await res.text().catch(() => "")}`, JSON.stringify(q));
    } catch (e) {
      console.error(`QUOTE REQUEST NOT SAVED: could not reach the editor: ${(e as Error).message}`, JSON.stringify(q));
    }
    return false;
  }
  const c = db();
  if (!c) {
    console.warn("Quote request NOT SAVED (this site isn't connected to the editor yet: set CMS_URL and QUOTE_INTAKE_SECRET):", JSON.stringify(q));
    return true;
  }
  const { ipHash: _ip, spamReason: _spam, ...row } = q;
  const { error } = await c.from("quote_requests").insert(row);
  if (error) {
    console.error("Could not save quote request:", error.message);
    return false;
  }
  return true;
}
