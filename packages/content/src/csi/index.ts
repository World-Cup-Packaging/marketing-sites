// CSI site content: read from the editor (Payload, apps/cms) when it's set up,
// otherwise from the starting content in ./static.ts.
import { cache } from "react";
import { cmsFileUrl, cmsFind, cmsLines, cmsParagraphs } from "@sites/data";
import type { BannerSlide, GalleryImage } from "@sites/ui";
import * as fallback from "./static";
import type { Block, Category, ContentPage, Machine, Seo, Shot } from "./static";

export type { Block, Category, ContentPage, Machine, Seo, Shot, Spec } from "./static";
export { alsoBuilt } from "./static";

// ---- Shapes of what the editor sends back (only the parts we use) ----
type Media = { url?: string | null; alt?: string | null; filename?: string | null } | number | string | null | undefined;
type Lines = { text?: string | null }[] | null | undefined;
type Link = { label?: string | null; href?: string | null; external?: boolean | null };
type Sheet = { file?: Media; title?: string | null };
type CmsSeo = { title?: string | null; description?: string | null; image?: Media } | null | undefined;

type CmsPage = {
  path: string; title: string; eyebrow?: string | null; summary?: string | null;
  gallery?: { image?: Media; caption?: string | null }[] | null;
  blocks?: {
    heading?: string | null; body?: string | null; list?: Lines; tint?: boolean | null;
    cards?: { title: string; body?: string | null; href?: string | null; image?: Media }[] | null;
    beforeAfter?: { before?: Media; after?: Media; caption?: string | null }[] | null;
  }[] | null;
  links?: Link[] | null; sheets?: Sheet[] | null; needs?: Lines; cta?: { title?: string | null; body?: string | null } | null;
  seo?: CmsSeo;
};
type CmsMachine = {
  id: number | string; slug: string; name: string; model?: string | null; family?: string | null; type?: string | null;
  summary?: string | null; intro?: string | null; offeredAs?: string | null;
  keySpecs?: { big: string; small: string }[] | null; standard?: Lines; options?: Lines; safety?: Lines;
  specs?: { label: string; value: string }[] | null; footprint?: { label: string; value: string }[] | null; footprintNote?: string | null;
  images?: { image?: Media; caption?: string | null }[] | null; sheet?: Sheet | null;
  related?: ({ slug?: string } | number | string)[] | null;
  seo?: CmsSeo;
};
type CmsCategory = {
  slug: string; name: string; eyebrow?: string | null; summary?: string | null; intro?: string | null;
  models?: ({ slug?: string } | number | string)[] | null; also?: Lines; needs?: Lines; image?: Media;
  gallery?: { image?: Media; caption?: string | null }[] | null;
  subcategories?: { title: string; body?: string | null; href: string; image?: Media }[] | null;
  seo?: CmsSeo;
};
type CmsBanner = {
  slides?: {
    eyebrow?: string | null; title: string; body?: string | null;
    cta?: Link | null; cta2?: Link | null; image?: Media; imageContain?: boolean | null;
    badgeBig?: string | null; badgeSmall?: string | null;
  }[] | null;
};

// ---- Converters ----
const src = (m: Media) => (m && typeof m === "object" ? cmsFileUrl(m.url) : "");
const alt = (m: Media) => (m && typeof m === "object" ? m.alt ?? "" : "");
const shot = (m: Media): Shot => ({ src: src(m), alt: alt(m) });
const photo = (r: { image?: Media; caption?: string | null }): GalleryImage => ({ src: src(r.image), alt: alt(r.image), caption: r.caption ?? undefined });
const hasFile = (r: { image?: Media }) => Boolean(src(r.image));
const slugOf = (r: { slug?: string } | number | string) => (typeof r === "object" ? r.slug : undefined);
const sheet = (s: Sheet | null | undefined) => (s && src(s.file) ? { href: src(s.file), title: s.title || alt(s.file) || "Spec sheet" } : undefined);
const opt = <T,>(list: T[]) => (list.length ? list : undefined);
const toSeo = (s: CmsSeo): Seo | undefined => {
  const out: Seo = { title: s?.title?.trim() || undefined, description: s?.description?.trim() || undefined, image: src(s?.image) || undefined };
  return out.title || out.description || out.image ? out : undefined;
};

function toPage(p: CmsPage): ContentPage {
  return {
    path: p.path.replace(/^\/+|\/+$/g, ""),
    title: p.title,
    eyebrow: p.eyebrow ?? "",
    summary: p.summary ?? "",
    gallery: opt((p.gallery ?? []).filter(hasFile).map(photo)),
    blocks: (p.blocks ?? []).map((b): Block => ({
      heading: b.heading || undefined,
      body: opt(cmsParagraphs(b.body)),
      list: opt(cmsLines(b.list)),
      cards: opt((b.cards ?? []).map((c) => ({ title: c.title, body: c.body ?? "", href: c.href || undefined, image: src(c.image) || undefined }))),
      beforeAfter: opt((b.beforeAfter ?? []).filter((x) => src(x.before) && src(x.after)).map((x) => ({ before: shot(x.before), after: shot(x.after), caption: x.caption ?? undefined }))),
      tint: b.tint || undefined,
    })),
    sheets: opt((p.sheets ?? []).map(sheet).filter((s): s is { href: string; title: string } => Boolean(s))),
    needs: opt(cmsLines(p.needs)),
    cta: p.cta?.title ? { title: p.cta.title, body: p.cta.body ?? "" } : undefined,
    links: opt((p.links ?? []).filter((l) => l.href && l.label).map((l) => ({ label: l.label!, href: l.href!, external: l.external || undefined }))),
    seo: toSeo(p.seo),
  };
}

function toMachine(m: CmsMachine): Machine {
  return {
    slug: m.slug, name: m.name, model: m.model ?? "", family: m.family ?? "Other", type: m.type ?? "",
    summary: m.summary ?? "", intro: cmsParagraphs(m.intro), offeredAs: m.offeredAs ?? "",
    keySpecs: m.keySpecs ?? [], standard: cmsLines(m.standard), options: cmsLines(m.options), safety: cmsLines(m.safety),
    specs: m.specs ?? [], footprint: m.footprint ?? [], footprintNote: m.footprintNote || undefined,
    images: (m.images ?? []).filter(hasFile).map(photo),
    sheet: sheet(m.sheet),
    related: (m.related ?? []).map(slugOf).filter((s): s is string => Boolean(s)),
    seo: toSeo(m.seo),
  };
}

function toCategory(c: CmsCategory): Category {
  return {
    slug: c.slug, name: c.name, eyebrow: c.eyebrow ?? "", summary: c.summary ?? "", intro: cmsParagraphs(c.intro),
    models: (c.models ?? []).map(slugOf).filter((s): s is string => Boolean(s)),
    also: opt(cmsLines(c.also)),
    subcategories: opt((c.subcategories ?? []).map((s) => ({ title: s.title, body: s.body ?? "", href: s.href, image: src(s.image) }))),
    image: c.image && src(c.image) ? shot(c.image) : undefined,
    gallery: opt((c.gallery ?? []).filter(hasFile).map(photo)),
    needs: opt(cmsLines(c.needs)),
    seo: toSeo(c.seo),
  };
}

// ---- Loaders (cached for one page render) ----
/** Pages the site always needs. If the editor doesn't have one yet, the starting version from code is used
 *  until someone clicks "Load starting content" in the editor (which copies it in so it can be edited). */
const ALWAYS = ["privacy"];

export const getPages = cache(async (): Promise<ContentPage[]> => {
  const docs = await cmsFind<CmsPage>("pages", "csi", 1);
  if (!docs?.length) return fallback.pages;
  const pages = docs.map(toPage);
  const missing = fallback.pages.filter((p) => ALWAYS.includes(p.path) && !pages.some((x) => x.path === p.path));
  return [...pages, ...missing];
});

export async function getPage(path: string) {
  return (await getPages()).find((p) => p.path === path);
}

/** The page names under a section, e.g. "winders" for rebuilds/winders. */
export async function sectionPaths(section: string) {
  return (await getPages()).filter((p) => p.path.startsWith(section + "/")).map((p) => p.path.split("/")[1]);
}

export const getMachines = cache(async (): Promise<Machine[]> => {
  const docs = await cmsFind<CmsMachine>("machines", "csi", 1);
  // A machine with no photo can't show on the site's cards, so it waits until it has one.
  return docs?.length ? docs.map(toMachine).filter((m) => m.images.length) : fallback.machines;
});

export async function getMachine(slug: string) {
  return (await getMachines()).find((m) => m.slug === slug);
}

export const getCategories = cache(async (): Promise<Category[]> => {
  const docs = await cmsFind<CmsCategory>("machine-types", "csi", 1);
  return docs?.length ? docs.map(toCategory) : fallback.categories;
});

export async function getCategory(slug: string) {
  return (await getCategories()).find((c) => c.slug === slug);
}

/** The machine groups, in the order they first appear. */
export async function getFamilies(): Promise<string[]> {
  return [...new Set((await getMachines()).map((m) => m.family))];
}

export const familySlug = (f: string) => f.toLowerCase().replace(/\s+/g, "-");

/** Every spec sheet, for the downloads list. */
export async function getAllSheets() {
  const machines = await getMachines();
  return [
    ...machines.flatMap((m) => (m.sheet ? [{ ...m.sheet, group: "Machines" }] : [])),
    ...fallback.allSheets.filter((s) => s.group !== "Machines" || s.href.includes("all-models")),
  ];
}

export const getBannerSlides = cache(async (): Promise<BannerSlide[]> => {
  const docs = await cmsFind<CmsBanner>("banners", "csi", 1);
  const slides = docs?.[0]?.slides ?? [];
  if (!slides.length) return fallback.bannerSlides;
  return slides.map((s) => ({
    eyebrow: s.eyebrow ?? "",
    title: s.title,
    body: s.body ?? "",
    cta: { label: s.cta?.label || "Get a quote", href: s.cta?.href || "/contact", external: s.cta?.external || undefined },
    cta2: s.cta2?.label && s.cta2.href ? { label: s.cta2.label, href: s.cta2.href } : undefined,
    image: src(s.image) ? { src: src(s.image), alt: alt(s.image), contain: s.imageContain || undefined } : undefined,
    badge: !src(s.image) && s.badgeBig ? { big: s.badgeBig, small: s.badgeSmall ?? "" } : undefined,
  }));
});
