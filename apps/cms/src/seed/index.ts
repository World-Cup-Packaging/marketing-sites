// "Load starting content": copies what the three websites show today into the editor.
// Safe to run more than once: it only fills in what's missing for each website.
import fs from "fs/promises";
import path from "path";
import type { Payload } from "payload";
import { seedCaseStudies, seedProducts, type Company } from "@sites/data";
import { bannerSlides, categories, home, machines, menu, pages, rebuilds } from "@sites/content/csi/static";
type NavItem = (typeof menu)[number];

const WEBSITES: { slug: Company; name: string; siteUrl: string; quoteEmail?: string }[] = [
  { slug: "worldcup", name: "World Cup Packaging", siteUrl: "https://worldcuppack.com" },
  { slug: "csi", name: "Converting Systems Inc.", siteUrl: "https://convertingsystems.com", quoteEmail: "sales@convertingsystems.com" },
  { slug: "wcp", name: "World Contract Packagers", siteUrl: "https://worldcontractpack.com" },
];

const MIME: Record<string, string> = {
  ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml", ".gif": "image/gif", ".pdf": "application/pdf",
};

type Id = number;
const lines = (xs?: string[]) => (xs ?? []).map((text) => ({ text }));
const paras = (xs?: string[]) => (xs ?? []).join("\n\n");

/** Where the CSI site's photos and PDFs live (its public folder). */
function csiPublicDir() {
  return process.env.CSI_PUBLIC_DIR || path.resolve(process.cwd(), "../csi/public");
}

export async function loadStarterContent(payload: Payload, csiSiteUrl?: string): Promise<string[]> {
  const log: string[] = [];
  const tenantIds = {} as Record<Company, Id>;

  for (const w of WEBSITES) {
    const found = await payload.find({ collection: "tenants", where: { slug: { equals: w.slug } }, limit: 1 });
    tenantIds[w.slug] = found.docs[0]?.id ?? (await payload.create({ collection: "tenants", data: w })).id;
    if (!found.docs[0]) log.push(`Added website: ${w.name}`);
  }

  const count = async (collection: "banners" | "home-page" | "rebuilds-page" | "menus", t: Company) =>
    (await payload.count({ collection, where: { tenant: { equals: tenantIds[t] } } })).totalDocs;
  /** True when this website already has a document with this web address, so it isn't added twice. */
  const has = async (collection: "machines" | "machine-types" | "pages" | "case-studies", t: Company, field: "slug" | "path", value: string) =>
    (await payload.count({ collection, where: { and: [{ tenant: { equals: tenantIds[t] } }, { [field]: { equals: value } }] } })).totalDocs > 0;

  // ---- Photos and PDFs (CSI) ----
  const mediaCache = new Map<string, Id>();
  const fileId = async (src: string | undefined, alt: string): Promise<Id | undefined> => {
    if (!src) return undefined;
    if (mediaCache.has(src)) return mediaCache.get(src);
    const name = path.basename(src);
    const existing = await payload.find({
      collection: "media",
      where: { and: [{ tenant: { equals: tenantIds.csi } }, { filename: { equals: name } }] },
      limit: 1,
    });
    let id: Id | undefined = existing.docs[0]?.id;
    if (!id) {
      let data: Buffer | undefined;
      try {
        data = await fs.readFile(path.join(csiPublicDir(), src));
      } catch {
        if (csiSiteUrl) {
          const res = await fetch(new URL(src, csiSiteUrl));
          if (res.ok) data = Buffer.from(await res.arrayBuffer());
        }
      }
      if (!data) {
        log.push(`Couldn't find ${src}; left it out.`);
        return undefined;
      }
      const mimetype = MIME[path.extname(name).toLowerCase()] ?? "application/octet-stream";
      try {
        const doc = await payload.create({
          collection: "media",
          data: { alt: alt || name, tenant: tenantIds.csi },
          file: { data, name, size: data.length, mimetype },
        });
        id = doc.id;
      } catch (e) {
        log.push(`Couldn't copy ${src} (${(e as Error).message}); left it out.`);
        return undefined;
      }
    }
    mediaCache.set(src, id);
    return id;
  };
  const photos = async (xs: { src: string; alt: string; caption?: string }[] | undefined) =>
    (await Promise.all((xs ?? []).map(async (x) => ({ image: await fileId(x.src, x.alt), caption: x.caption }))))
      .filter((x): x is { image: Id; caption: string | undefined } => x.image != null);

  // ---- CSI machines ----
  const csi = tenantIds.csi;
  const machineIds = new Map<string, Id>();
  {
    let order = 0;
    const added: string[] = [];
    for (const m of machines) {
      order += 10;
      if (await has("machines", "csi", "slug", m.slug)) continue;
      const doc = await payload.create({
        collection: "machines",
        draft: false,
        data: {
          tenant: csi, _status: "published", sortOrder: order, slug: m.slug, name: m.name, model: m.model,
          family: m.family, type: m.type, summary: m.summary, intro: paras(m.intro), offeredAs: m.offeredAs,
          keySpecs: m.keySpecs, standard: lines(m.standard), options: lines(m.options), safety: lines(m.safety),
          specs: m.specs, footprint: m.footprint, footprintNote: m.footprintNote,
          images: await photos(m.images),
          sheet: m.sheet ? { file: await fileId(m.sheet.href, m.sheet.title), title: m.sheet.title } : undefined,
        },
      });
      machineIds.set(m.slug, doc.id);
      added.push(m.slug);
    }
    const all = await payload.find({ collection: "machines", where: { tenant: { equals: csi } }, pagination: false, depth: 0 });
    for (const d of all.docs) machineIds.set(d.slug, d.id);
    for (const slug of added) {
      const m = machines.find((x) => x.slug === slug)!;
      const related = m.related.map((s) => machineIds.get(s)).filter((x): x is Id => x != null);
      if (related.length) await payload.update({ collection: "machines", id: machineIds.get(slug)!, data: { related } });
    }
    if (added.length) log.push(`CSI: added ${added.length} machines`);
  }

  // ---- CSI machine types ----
  {
    let order = 0;
    let added = 0;
    for (const c of categories) {
      order += 10;
      if (await has("machine-types", "csi", "slug", c.slug)) continue;
      await payload.create({
        collection: "machine-types",
        draft: false,
        data: {
          tenant: csi, _status: "published", sortOrder: order, slug: c.slug, name: c.name, eyebrow: c.eyebrow,
          summary: c.summary, intro: paras(c.intro),
          models: c.models.map((s) => machineIds.get(s)).filter((x): x is Id => x != null),
          also: lines(c.also), needs: lines(c.needs),
          image: c.image ? await fileId(c.image.src, c.image.alt) : undefined,
          gallery: await photos(c.gallery),
          subcategories: await Promise.all((c.subcategories ?? []).map(async (s) => ({ title: s.title, body: s.body, href: s.href, image: await fileId(s.image || undefined, s.title) }))),
        },
      });
      added++;
    }
    if (added) log.push(`CSI: added ${added} machine types`);
  }

  // ---- CSI pages ----
  {
    let added = 0;
    let order = 0;
    for (const p of pages) {
      order += 10;
      if (await has("pages", "csi", "path", p.path)) continue;
      await payload.create({
        collection: "pages",
        draft: false,
        data: {
          tenant: csi, _status: "published", sortOrder: order, path: p.path, title: p.title, eyebrow: p.eyebrow, summary: p.summary,
          gallery: await photos(p.gallery),
          blocks: await Promise.all(p.blocks.map(async (b) => ({
            heading: b.heading, body: paras(b.body), list: lines(b.list), tint: b.tint ?? false,
            cards: await Promise.all((b.cards ?? []).map(async (c) => ({ title: c.title, body: c.body, href: c.href, image: await fileId(c.image, c.title) }))),
            beforeAfter: (await Promise.all((b.beforeAfter ?? []).map(async (x) => ({
              before: await fileId(x.before.src, x.before.alt), after: await fileId(x.after.src, x.after.alt), caption: x.caption,
            })))).filter((x): x is { before: Id; after: Id; caption: string | undefined } => x.before != null && x.after != null),
          }))),
          sheets: (await Promise.all((p.sheets ?? []).map(async (s) => ({ file: await fileId(s.href, s.title), title: s.title }))))
            .filter((s): s is { file: Id; title: string } => s.file != null),
          links: p.links ?? [],
          cta: p.cta ?? {},
          needs: lines(p.needs),
        },
      });
      added++;
    }
    if (added) log.push(`CSI: added ${added} pages`);
  }

  // ---- CSI homepage banner ----
  if ((await count("banners", "csi")) === 0) {
    await payload.create({
      collection: "banners",
      draft: false,
      data: {
        tenant: csi, _status: "published",
        slides: await Promise.all(bannerSlides.map(async (s) => ({
          eyebrow: s.eyebrow, title: s.title, body: s.body,
          cta: { label: s.cta.label, href: s.cta.href, external: s.cta.external ?? false },
          cta2: s.cta2 ? { label: s.cta2.label, href: s.cta2.href } : {},
          image: s.image ? await fileId(s.image.src, s.image.alt) : undefined,
          imageContain: s.image?.contain ?? false,
          badgeBig: s.badge?.big, badgeSmall: s.badge?.small,
        }))),
      },
    });
    log.push(`CSI: added the homepage banner (${bannerSlides.length} slides)`);
  }

  // ---- CSI homepage sections (under the banner) ----
  if ((await count("home-page", "csi")) === 0) {
    const pic = async (x?: { src: string; alt: string }) => (x ? await fileId(x.src, x.alt) : undefined);
    await payload.create({
      collection: "home-page",
      draft: false,
      data: {
        tenant: csi, _status: "published",
        facts: home.facts,
        intro: {
          eyebrow: home.intro.eyebrow, heading: home.intro.heading, body: home.intro.body,
          cards: await Promise.all(home.intro.cards.map(async (c) => ({
            title: c.title, body: c.body, href: c.href, linkLabel: c.linkLabel, image: await pic(c.image), contain: c.contain ?? false,
          }))),
        },
        rebuild: {
          eyebrow: home.rebuild.eyebrow, heading: home.rebuild.heading, body: home.rebuild.body,
          button: home.rebuild.button ?? {}, before: await pic(home.rebuild.before), after: await pic(home.rebuild.after), caption: home.rebuild.caption,
        },
        cases: home.cases,
        service: { ...home.service, image: await pic(home.service.image) },
        quote: home.quote,
      },
    });
    log.push("CSI: added the homepage sections");
  }

  // ---- CSI rebuilds overview page ----
  if ((await count("rebuilds-page", "csi")) === 0) {
    const pdf = async (x?: { href: string; title: string }) => (x ? { file: await fileId(x.href, x.title), title: x.title } : {});
    const f = rebuilds.featured;
    await payload.create({
      collection: "rebuilds-page",
      draft: false,
      data: {
        tenant: csi, _status: "published",
        title: rebuilds.title, summary: rebuilds.summary, steps: rebuilds.steps,
        cardsHeading: rebuilds.cardsHeading, subpages: rebuilds.subpages,
        beforeAfter: {
          eyebrow: rebuilds.beforeAfter.eyebrow, heading: rebuilds.beforeAfter.heading, body: rebuilds.beforeAfter.body,
          sets: await Promise.all(rebuilds.beforeAfter.sets.map(async (set) => ({
            title: set.title,
            views: (await Promise.all(set.views.map(async (v) => ({ label: v.label, before: await fileId(v.before.src, v.before.alt), after: await fileId(v.after.src, v.after.alt) }))))
              .filter((v): v is { label: string; before: Id; after: Id } => v.before != null && v.after != null),
          }))),
        },
        services: {
          eyebrow: rebuilds.services.eyebrow, heading: rebuilds.services.heading,
          items: await Promise.all(rebuilds.services.items.map(async (x) => ({ title: x.title, body: x.body, note: x.note, sheet: await pdf(x.sheet) }))),
        },
        loaner: rebuilds.loaner,
        featured: {
          eyebrow: f.eyebrow, heading: f.heading, body: paras(f.body), note: f.note,
          gallery: await photos(f.gallery), sheet: await pdf(f.sheet),
          columns: f.columns.map((c) => ({ title: c.title, items: lines(c.items) })),
        },
        cta: rebuilds.cta,
      },
    });
    log.push("CSI: added the rebuilds overview page");
  }

  // ---- CSI menu ----
  if ((await count("menus", "csi")) === 0) {
    const row = (n: NavItem) => ({ label: n.label, href: n.href });
    const items = menu.map((top) => ({
      ...row(top),
      dropdown: (top.children ?? []).map((d) => ({ ...row(d), subitems: (d.children ?? []).map(row) })),
    }));
    await payload.create({ collection: "menus", draft: false, data: { tenant: csi, _status: "published", items } });
    log.push("CSI: added the menu");
  }

  // ---- World Cup and World Contract: machines and case studies ----
  for (const t of ["worldcup", "wcp"] as const) {
    const products = seedProducts.filter((p) => p.company === t);
    let added = 0;
    for (const p of products) {
      if (await has("machines", t, "slug", p.slug)) continue;
      await payload.create({
        collection: "machines",
        draft: false,
        data: {
          tenant: tenantIds[t], _status: "published", sortOrder: p.sort_order, slug: p.slug, name: p.name,
          family: p.category, summary: p.summary, intro: p.details, specs: p.specs,
        },
      });
      added++;
    }
    if (added) log.push(`${t === "wcp" ? "World Contract" : "World Cup"}: added ${added} machines`);
  }
  for (const t of ["worldcup", "csi", "wcp"] as const) {
    const studies = seedCaseStudies.filter((c) => c.company === t);
    let added = 0;
    for (const c of studies) {
      if (await has("case-studies", t, "slug", c.slug)) continue;
      await payload.create({
        collection: "case-studies",
        draft: false,
        data: { tenant: tenantIds[t], _status: "published", sortOrder: c.sort_order, slug: c.slug, title: c.title, industry: c.industry, body: c.body, result: c.result },
      });
      added++;
    }
    if (added) log.push(`${WEBSITES.find((w) => w.slug === t)!.name}: added ${added} case studies`);
  }

  if (!log.length) log.push("Everything was already there. Nothing to add.");
  return log;
}
