// Old worldcuppack.com addresses → their new page on this site.
//
// Why: when worldcuppack.com is pointed at this site, people (and Google) will
// still arrive on the old WordPress addresses. Each line sends one old address
// to the closest new page with a permanent (301) redirect, so visitors land
// somewhere useful and Google carries the old page's ranking over.
//
// Harmless before cutover: no page on the new site uses these paths.
// Format: [old path, new path]. Old addresses ending in "/" work too.

type Legacy = [from: string, to: string];

export const legacy: Legacy[] = [
  ["/home", "/"],
  ["/product-line", "/machines"],
  ["/product-entries/rotary", "/machines"],
  ["/product-entries/inline", "/machines"],
  ["/product-item/rotary-8-12", "/machines/rotary-8-12"],
  ["/product-item/rotary-8-80", "/machines/rotary-8-80"],
  ["/product-item/rotary-12-32", "/machines/rotary-12-32"],
  ["/product-item/rotary-16-32", "/machines/rotary-16-32-dual"],
  ["/product-item/in-line-machine", "/machines"],
  ["/contact-us", "/contact"],
  ["/contact-world-cup-package-for-parts-or-services", "/contact"],
  ["/privacy-policy", "/"], // no privacy page yet
  // Any other old product page
  ["/product-item/:slug", "/machines"],
  ["/product-entries/:slug", "/machines"],
];
