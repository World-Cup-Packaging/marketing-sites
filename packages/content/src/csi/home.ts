// The CSI homepage sections under the banner. The site falls back to this when the
// editor isn't set up, and the editor's "Load starting content" button copies it in.
import type { Shot } from "./pages";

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

const img = (file: string, alt: string): Shot => ({ src: `/images/${file}.webp`, alt });

export const home: HomeContent = {
  facts: [
    { big: "New machines", small: "Winders, bag machines, separators" },
    { big: "Rebuilds", small: "Older machines brought up to date" },
    { big: "CSI-Parts", small: "Custom and hard-to-find parts" },
    { big: "US and overseas", small: "Machines running worldwide" },
  ],
  intro: {
    eyebrow: "One source for your film line",
    heading: "The machine you need, without every bell and whistle you don't",
    body: "Most of what we build is changed for the customer's film, roll size and floor. You get dependable equipment and a price that pays back.",
    cards: [
      {
        title: "New machines",
        body: "Winders, coreless winders, bag machines and separators, built to your spec.",
        href: "/machines",
        linkLabel: "See new machines",
        image: img("bag-machine-clamshell-guard", "New CSI bag machine with clear clamshell safety guard"),
      },
      {
        title: "Rebuilds and upgrades",
        body: "Bring older CSI and other makes up to today's standards for a fraction of new.",
        href: "/rebuilds",
        linkLabel: "See before and after",
        image: img("rebuild-separator-before", "Worn separator as it arrived at CSI for rebuilding"),
      },
      {
        title: "CSI-Parts",
        body: "Replacement parts, plus reverse engineering and fabrication of custom and hard-to-find parts.",
        href: "/parts",
        linkLabel: "See CSI-Parts",
        image: { src: "/brand/csi-parts-logo.svg", alt: "CSI-Parts, a division of Converting Systems Inc." },
        contain: true,
      },
    ],
  },
  rebuild: {
    eyebrow: "Rebuilds",
    heading: "Same machine. Years more life.",
    body: "We strip it down, replace what's worn, update the controls and safety, and send it back ready to run.",
    button: { label: "How rebuilds work", href: "/rebuilds" },
    before: img("rebuild-separator-before", "Bag separator as it arrived: worn green paint and old controls"),
    after: img("rebuild-separator-after", "The same separator after a CSI rebuild, repainted with new controls and guarding"),
    caption: "Bag separator, before and after a CSI rebuild.",
  },
  cases: {
    eyebrow: "Case studies",
    heading: "Proof from the plant floor",
    emptyText: "Blown and cast film, packaging, converting and printing plants across the US and overseas run CSI machines.",
    industriesLabel: "Industries we serve:",
    industries: [
      { label: "Blown film", href: "/industries/blown-film" },
      { label: "Paper", href: "/industries/paper" },
      { label: "Non-woven", href: "/industries/non-woven" },
    ],
  },
  service: {
    eyebrow: "Service",
    heading: "We keep your line running",
    body: "Already run CSI equipment? Soon you will be able to log in to see your machines, parts lists and manuals, and order parts without the phone tag.",
    image: img("rebuild-gec1008-after", "A rebuilt winder on the CSI shop floor"),
    buttons: [
      { label: "Our service", href: "/service" },
      { label: "Customer login", href: "/login" },
    ],
  },
  quote: {
    title: "Tell us about your line",
    body: "A few quick answers and we will call you to talk it through.",
  },
};
