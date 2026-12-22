// The shapes of CSI's content as the pages use it (made from the editor's content in ./index.ts).
import type { GalleryImage } from "@/ui";

export type Shot = { src: string; alt: string };

export type Block = {
  heading?: string;
  body?: string[];
  list?: string[];
  cards?: { title: string; body: string; href?: string; image?: string }[];
  beforeAfter?: { before: Shot; after: Shot; caption?: string }[];
  tint?: boolean;
};

/** Optional "Search & sharing" overrides set in the editor. Blank = use the page's own title, summary and photo. */
export type Seo = { title?: string; description?: string; image?: string };

export type ContentPage = {
  path: string;
  title: string;
  eyebrow: string;
  summary: string;
  gallery?: GalleryImage[];
  blocks: Block[];
  sheets?: { href: string; title: string }[];
  needs?: string[];
  cta?: { title: string; body: string };
  links?: { label: string; href: string; external?: boolean }[];
  seo?: Seo;
};

export type Spec = { label: string; value: string };

export type Machine = {
  slug: string;
  name: string;
  model: string;
  /** Group on the machines page, e.g. "Winders". */
  family: string;
  type: string;
  summary: string;
  intro: string[];
  offeredAs: string;
  keySpecs: { big: string; small: string }[];
  standard: string[];
  options: string[];
  safety: string[];
  specs: Spec[];
  footprint: Spec[];
  footprintNote?: string;
  images: GalleryImage[];
  sheet?: { href: string; title: string };
  related: string[];
  seo?: Seo;
};

/** Machine type pages, e.g. Dual Turret Winders. */
export type Category = {
  slug: string;
  name: string;
  eyebrow: string;
  summary: string;
  intro: string[];
  models: string[];
  also?: string[];
  subcategories?: { title: string; body: string; href: string; image: string }[];
  image?: GalleryImage;
  /** More photos for the type page; the first is the big one. Falls back to `image`. */
  gallery?: GalleryImage[];
  needs?: string[];
  seo?: Seo;
};

export type HomeLink = { label: string; href: string };

export type HomeCard = { title: string; body: string; href: string; linkLabel: string; image?: Shot; contain?: boolean };

export type HomeContent = {
  facts: { big: string; small: string }[];
  intro: { eyebrow: string; heading: string; body: string; cards: HomeCard[] };
  rebuild: { eyebrow: string; heading: string; body: string; button?: HomeLink; before?: Shot; after?: Shot; caption?: string };
  cases: { eyebrow: string; heading: string; emptyText: string; industriesLabel: string; industries: HomeLink[] };
  service: { eyebrow: string; heading: string; body: string; image?: Shot; buttons: HomeLink[] };
  quote: { title: string; body: string };
};

type TitleBody = { title: string; body: string };
type Sheet = { href: string; title: string };

export type RebuildsContent = {
  title: string;
  summary: string;
  steps: TitleBody[];
  cardsHeading: string;
  subpages: (TitleBody & { href: string })[];
  beforeAfter: { eyebrow: string; heading: string; body: string; sets: { title: string; views: { label: string; before: Shot; after: Shot }[] }[] };
  services: { eyebrow: string; heading: string; items: (TitleBody & { note?: string; sheet?: Sheet })[] };
  loaner: { eyebrow: string; heading: string; body: string; facts: TitleBody[] };
  /** "Featured rebuild". In the note, [link text](/web-address) becomes a link. */
  featured: { eyebrow: string; heading: string; body: string[]; note: string; gallery: GalleryImage[]; sheet?: Sheet; columns: { title: string; items: string[] }[] };
  cta: { title: string; body: string; button: string };
  seo?: Seo;
};

export type CaseStudy = { slug: string; industry: string; title: string; body: string; result: string };
