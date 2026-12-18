// Old worldcontractpack.com addresses → their new page on this site.
//
// Why: when worldcontractpack.com is pointed at this site, people (and Google)
// will still arrive on the old ".php" addresses. Each line sends one old
// address to the closest new page with a permanent (301) redirect.
//
// Harmless before cutover: no page on the new site uses these paths.
// Format: [old path, new path]. Old addresses ending in "/" work too.

type Legacy = [from: string, to: string];

export const legacy: Legacy[] = [
  ["/index.php", "/"],
  ["/services.php", "/services"],
  ["/materials.php", "/services"],
  ["/pictures.php", "/services"],
  ["/certifications.php", "/#quality"],
  // Old certificate PDFs (the SQF one is from 2014 and expired): send people
  // to the current quality section instead of a stale document.
  ["/Certifications/:file*", "/#quality"],
  // Pages that may have existed but are not in Google today
  ["/about.php", "/"],
  ["/contact.php", "/contact"],
  ["/:page.php", "/"],
];
