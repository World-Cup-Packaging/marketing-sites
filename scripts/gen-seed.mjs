// Rebuilds supabase/seed.sql from packages/data/src/seed.ts.
// Usage: pnpm seed:sql   (needs Node 22+)
import { writeFileSync } from "node:fs";
import { seedCaseStudies, seedProducts } from "../packages/data/src/seed.ts";

const q = (v) => (v === null || v === undefined ? "null" : `'${String(v).replace(/'/g, "''")}'`);
let sql = "-- Starter content for the marketing sites. Safe to run more than once.\n\n";
for (const p of seedProducts) {
  sql += `insert into public.products (company, slug, name, category, summary, details, specs, sort_order, published) values (${q(p.company)}, ${q(p.slug)}, ${q(p.name)}, ${q(p.category)}, ${q(p.summary)}, ${q(p.details)}, ${q(JSON.stringify(p.specs))}::jsonb, ${p.sort_order}, ${p.published}) on conflict (company, slug) do nothing;\n`;
}
sql += "\n";
for (const c of seedCaseStudies) {
  sql += `insert into public.case_studies (company, slug, industry, title, body, result, sort_order, published) values (${q(c.company)}, ${q(c.slug)}, ${q(c.industry)}, ${q(c.title)}, ${q(c.body)}, ${q(c.result)}, ${c.sort_order}, ${c.published}) on conflict (company, slug) do nothing;\n`;
}
writeFileSync(new URL("../supabase/seed.sql", import.meta.url), sql);
console.log("Wrote supabase/seed.sql");
