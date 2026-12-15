// Search engines and AI assistants: page titles, Google descriptions, link previews
// and the "structured data" (schema.org) that tells them who CSI is and what it builds.
// Everything here uses real facts from site.config.tsx and the page content. Nothing invented.
import type { Metadata } from "next";
import type { ContentPage, Seo } from "@sites/content/csi";
import { cmsFileUrl } from "@sites/data";
import { site } from "@/site.config";

/** Full web address for a path or file on this site (or a file from the editor). */
export function absolute(pathOrUrl: string): string {
  if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
  if (pathOrUrl.startsWith("/media/") || pathOrUrl.startsWith("/api/")) return cmsFileUrl(pathOrUrl);
  return `${site.url.replace(/\/+$/, "")}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

const host = (u: string) => {
  try {
    return new URL(u.includes("://") ? u : `https://${u}`).host.replace(/^www\./, "");
  } catch {
    return "";
  }
};

/**
 * Whether search engines may list this copy of the site.
 * Only the live site on CSI's own domain is listed. Preview copies and the temporary
 * *.vercel.app address are hidden, so Google doesn't list a test copy, or list the new
 * site under the wrong address before the domain is switched over.
 * On Vercel, VERCEL_PROJECT_PRODUCTION_URL is the project's main domain; once
 * convertingsystems.com is added there (and the site redeployed), listing turns on by itself.
 */
export function indexable(): boolean {
  if (process.env.SITE_INDEXING === "off") return false;
  if (process.env.SITE_INDEXING === "on") return true;
  if (!process.env.VERCEL) return false; // local copies
  if (process.env.VERCEL_ENV !== "production") return false;
  const live = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "";
  return Boolean(live) && host(live) === host(site.url) && !live.endsWith(".vercel.app");
}

/** Trims text to about what Google shows (~160 characters), at a word boundary. */
export function clip(text: string, max = 160): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "")}…`;
}

const shareImageAlt = "Converting Systems Inc.: winders, bag machines and rebuilds. Schaumburg, Illinois, 847-519-0232.";

type PageMetaInput = {
  /** Shown in the browser tab and in Google, before " | Converting Systems". */
  title: string;
  description: string;
  /** This page's address, e.g. /machines/bag-machine-1801. */
  path: string;
  /** Photo for link previews; the site-wide share image is used when there's none. */
  image?: { src: string; alt?: string };
  /** Overrides set in the editor's "Search & sharing" tab. */
  seo?: Seo;
};

/** Title, description, canonical address and link-preview details for one page. */
export function pageMeta({ title, description, path, image, seo }: PageMetaInput): Metadata {
  const t = seo?.title || title;
  const d = clip(seo?.description || description);
  const img = seo?.image ? { src: seo.image, alt: t } : image?.src ? image : undefined;
  // Pages without their own photo use the site-wide share image (app/opengraph-image.png).
  const images = img ? [{ url: absolute(img.src), alt: img.alt || t }] : [{ url: absolute("/opengraph-image.png"), width: 1200, height: 630, alt: shareImageAlt }];
  return {
    title: t,
    description: d,
    alternates: { canonical: path },
    openGraph: { title: t, description: d, url: path, siteName: site.name, type: "website", locale: "en_US", images },
    twitter: { card: "summary_large_image", title: t, description: d, images: images.map((i) => i.url) },
  };
}

// ---------- Structured data (schema.org JSON-LD) ----------

export const orgId = `${site.url}#organization`;
const websiteId = `${site.url}#website`;

/** Who CSI is: name, address, phone, logo, what it builds. Linked from every other item. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: site.legalName,
        alternateName: ["Converting Systems", "CSI"],
        url: site.url,
        logo: absolute("/brand/csi-logo.svg"),
        image: absolute("/opengraph-image.png"),
        description: site.description,
        telephone: "+1-847-519-0232",
        email: site.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressRegion: site.address.region,
          postalCode: site.address.zip,
          addressCountry: "US",
        },
        contactPoint: [
          { "@type": "ContactPoint", contactType: "sales", telephone: "+1-847-519-0232", email: site.email, areaServed: "Worldwide", availableLanguage: "English" },
        ],
        knowsAbout: [
          "Film winders", "Dual turret winders", "Single turret winders", "Coreless winders", "Cantilevered torque winders",
          "Unwinders", "Bag machines", "Bag separators", "Machine rebuilds", "Blown film", "Cast film",
          "Plastic film converting", "Replacement parts", "Reverse engineering of machine parts",
        ],
        subOrganization: { "@type": "Organization", name: "CSI-Parts", url: "https://www.csi-parts.com", description: "Replacement parts, plus reverse engineering and fabrication of custom and hard-to-find parts. A division of Converting Systems Inc." },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site.url,
        name: site.name,
        publisher: { "@id": orgId },
        inLanguage: "en-US",
      },
    ],
  };
}

/** The "Home / New machines / Winders" trail, so Google can show it under the result. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absolute(it.path),
    })),
  };
}

/** A page that offers a service (rebuilds, add-ons, start-ups and so on). */
export function serviceJsonLd({ name, description, path, image }: { name: string; description: string; path: string; image?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absolute(path),
    ...(image ? { image: absolute(image) } : {}),
    provider: { "@id": orgId },
    areaServed: "Worldwide",
  };
}

// ---------- Text pages (rebuilds, add-ons, service, industries, about...) ----------

/** Sections whose pages describe a service CSI sells. */
const serviceSections: Record<string, string> = { rebuilds: "Rebuilds", "add-ons": "Add-ons", service: "Service", parts: "CSI-Parts" };

/** Title, description and link preview for a text page from the editor. */
export function contentMeta(p: ContentPage): Metadata {
  const photo = p.gallery?.[0] ?? p.blocks.flatMap((b) => b.beforeAfter ?? []).map((x) => x.after)[0];
  return pageMeta({ title: p.title, description: p.summary || p.blocks.find((b) => b.body?.length)?.body?.[0] || site.description, path: `/${p.path}`, image: photo, seo: p.seo });
}

/** Structured data for a text page: its breadcrumb trail, plus a Service for service pages. */
export function contentJsonLd(p: ContentPage, parentTitle?: string) {
  const [section, sub] = p.path.split("/");
  const crumbs = sub ? [{ name: parentTitle ?? section, path: `/${section}` }, { name: p.title, path: `/${p.path}` }] : [{ name: p.title, path: `/${p.path}` }];
  const out: Record<string, unknown>[] = [breadcrumbJsonLd(crumbs)];
  if (section in serviceSections && p.path !== "rebuilds") {
    const photo = p.gallery?.[0]?.src;
    out.push(serviceJsonLd({ name: p.title, description: clip(p.seo?.description || p.summary || p.title, 300), path: `/${p.path}`, image: photo }));
  }
  return out;
}
