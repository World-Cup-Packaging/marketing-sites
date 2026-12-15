// Homepage banner slides. Edit, add, remove or reorder these to change what the banner shows.
// Each slide: eyebrow (small label), title, body, a button (cta), and either an image or a badge.
import type { BannerSlide } from "@sites/ui";
import { quoteHref } from "@sites/ui/prefill";

// The first slide is the page's main headline, so keep it about CSI as a whole.
export const bannerSlides: BannerSlide[] = [
  {
    eyebrow: "American-made plastics machinery",
    title: "Winders and bag machines that earn their keep",
    body: "New machines built to your line, rebuilds that put older equipment back to work, and the hard-to-find parts that keep it all running.",
    cta: { label: "Get a quote", href: "/contact" },
    cta2: { label: "See a rebuild", href: "/rebuilds" },
    image: { src: "/images/rebuild-gec124-after.webp", alt: "Rebuilt dual turret winder in CSI blue and white with a touchscreen control cabinet" },
  },
  {
    eyebrow: "CSI-Parts",
    title: "A large selection of seal bars, many ready to ship next day",
    body: "Spec the seal bar you need with the Seal Bar Configurator on CSI-Parts.com, made in the USA with a 1-year warranty.",
    cta: { label: "Configure a seal bar", href: "https://www.csi-parts.com", external: true },
    image: { src: "/brand/csi-parts-logo.svg", alt: "CSI-Parts, a division of Converting Systems Inc.", contain: true },
  },
  {
    eyebrow: "New from CSI",
    title: "Meet CSI's newest machine: the Cantilevered Torque Winder",
    body: "Built in Schaumburg, Illinois, and backed by the team that services it.",
    cta: { label: "See the Torque Winder", href: "/machines/cantilevered-torque-winders" },
    image: { src: "/images/cantilevered-torque-winder.webp", alt: "CSI cantilevered torque winder", contain: true },
  },
  {
    eyebrow: "Rebuilding Loaner Program",
    title: "Keep running while we rebuild yours",
    body: "Lease a loaner winder or bag machine for free while we bring your older machine back to like-new. Typical turnaround is 8 to 12 weeks.",
    cta: { label: "Ask about a loaner", href: quoteHref({ need: "A loaner while we rebuild", message: "I'd like to ask about the Rebuilding Loaner Program." }) },
    image: { src: "/images/rebuild-gec1008-after.webp", alt: "Winder after a full CSI rebuild" },
  },
  {
    eyebrow: "Trade show",
    title: "See CSI at NPE2027 in Orlando",
    body: "Visit us at booth S13238 in the South Building Expo Hall. NPE: The Plastics Show runs May 3 to 7, 2027, at the Orange County Convention Center. Set up a time to meet our team.",
    cta: { label: "Book a meeting at NPE", href: quoteHref({ need: "Not sure", message: "I'd like to meet the CSI team at NPE2027." }) },
    badge: { big: "Booth S13238", small: "NPE2027 · May 3–7 · Orlando" },
  },
];
