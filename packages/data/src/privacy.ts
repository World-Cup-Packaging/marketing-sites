// Draft privacy policy and website disclaimer, shared by the three sites. Each company is separate,
// so every page is written in that company's own name ("we" = that company only).
// It keeps every point from the old sites' policies (CSI's "Disclaimer & Privacy Policy" and
// World Cup's "Privacy Policy"), reworded in plain English and updated for the new sites.
// This is a starting draft for the owners to review. It is not legal advice.

export type PrivacyInput = {
  /** Short name, e.g. "Converting Systems". */
  name: string;
  /** Full legal name, e.g. "Converting Systems Inc." */
  legalName: string;
  /** The website address, e.g. "https://www.convertingsystems.com". */
  url: string;
  phone: string;
  /** Email for privacy questions. Leave out if the company hasn't picked one yet. */
  email?: string;
  address: { street: string; city: string; region: string; zip: string };
  /** What the quote form asks about, e.g. "the product you fill, cup size and speed". */
  formAsks: string;
  /** Other websites of the same company this policy also covers, e.g. ["www.csi-parts.com"]. */
  alsoCovers?: string[];
  /** Notes about other companies' trademarks the site mentions. */
  trademarks?: string[];
};

export type PrivacySection = { heading: string; body?: string[]; list?: string[] };

export type PrivacyPolicy = {
  title: string;
  summary: string;
  /** Month the text was last changed. Update this whenever the wording changes. */
  updated: string;
  sections: PrivacySection[];
  /** Shown in the dashed "still to come" box until the owners sign off. */
  toReview: string[];
};

export const PRIVACY_UPDATED = "December 2026";

export function privacyPolicy(p: PrivacyInput): PrivacyPolicy {
  const co = p.legalName;
  const domain = p.url.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  const sites = [domain, ...(p.alsoCovers ?? [])];
  const many = sites.length > 1;
  const siteList = many ? `${sites.slice(0, -1).join(", ")} and ${sites[sites.length - 1]}` : sites[0];
  const addr = `${p.address.street}, ${p.address.city}, ${p.address.region} ${p.address.zip}`;
  const reach = p.email ? `email ${p.email}, call ${p.phone}, or write to us at ${addr}` : `call ${p.phone} or write to us at ${addr}`;

  return {
    title: "Privacy policy and disclaimer",
    summary: `How ${p.name} handles the information you share through ${siteList}, and the terms for using ${many ? "these websites" : "this website"}. In short: we use your information to answer you, and we never sell it.`,
    updated: PRIVACY_UPDATED,
    sections: [
      {
        heading: "Who we are",
        body: [
          `${many ? `The websites ${siteList} are` : `This website, ${domain}, is`} run by ${co} ("${p.name}", "we", "us"), ${addr}. This policy applies only to information collected through ${many ? "these websites" : "this website"}. It explains what we collect, why, who sees it and the choices you have.`,
        ],
      },
      {
        heading: "You don't have to give us anything",
        body: [
          "You can browse this site without telling us who you are. We only ask for contact details when you want something from us, such as a quote or a call back, and it is always your choice whether to send them.",
        ],
      },
      {
        heading: "What we collect",
        body: ["We only collect what you choose to give us, through the website's form or when you email or call us. When you ask for a quote or a call back, the form asks for:"],
        list: [
          "Your name and company",
          "A phone number or email address so we can reach you",
          `Details about your project, such as ${p.formAsks}`,
          "Anything else you choose to write in the message box",
          "Which page of the site you sent the form from, so we know what you were looking at",
        ],
      },
      {
        heading: "Emails and calls",
        body: ["When you email us, we may keep the message and your email address, so we have a record of what you asked and can follow up."],
      },
      {
        heading: "What is recorded automatically",
        body: [
          "If you are just visiting, we don't collect personal information about you, apart from the basic technical details every website receives. The company that hosts this site keeps short-term logs of your IP address, browser type, the pages requested and the time, to keep the site running and secure.",
          "To block spam, we save a scrambled code made from your IP address alongside a quote request, not the address itself. We also note how long the form was open, because bots fill forms in faster than people do.",
        ],
      },
      {
        heading: "Cookies and analytics",
        body: [
          "Cookies are small files a website stores in your browser. This site does not use advertising or tracking cookies, and it does not use third-party analytics or ad networks. If that changes, we will update this page first.",
          "People who edit the website for us may get a cookie that lets them preview changes before they go live. Visitors never get it.",
          "Other websites you reach through links on this site may use their own cookies. We have no access to or control over those cookies and are not responsible for them.",
        ],
      },
      {
        heading: "How we use your information",
        body: ["We are the only owners of the information collected on this site. We use what you send us to:"],
        list: [
          "Answer you about the reason you contacted us, prepare a quote and follow up about your project",
          "Keep a record of our conversations with customers and prospects",
          "Protect the site and our inbox from spam and abuse",
          "Fix problems and improve the website",
        ],
      },
      {
        heading: "News from us, and opting out",
        body: [
          "Unless you ask us not to, we may occasionally email you about new products, services, specials or changes to this policy. You can opt out of any future contact from us at any time: reply to one of our emails or contact us using the details below.",
        ],
      },
      {
        heading: "We never sell your information",
        body: ["We do not sell or rent your information to anyone. We don't share it with anyone outside our company, except:"],
        list: [
          "When needed to do what you asked, for example a shipping company delivering your order",
          "The service providers that run this website for us: our website host, the database where quote requests are stored and the service that emails them to our team. They may use it only to provide that service to us",
          "When the law requires it, or to protect our rights or safety",
          `As part of a sale or merger of ${p.name}'s business`,
        ],
      },
      {
        heading: "Your choices",
        body: ["At any time, you can ask us to:"],
        list: [
          "Show you what information we have about you, if any",
          "Change or correct it",
          "Delete it",
          "Stop contacting you",
          "Answer any concern you have about how we use your information",
        ],
      },
      {
        heading: "How long we keep it",
        body: [
          "We keep quote requests and messages for as long as we need them to work with you and to keep normal business records. Requests marked as spam are deleted from time to time.",
        ],
      },
      {
        heading: "Security",
        body: [
          'We take reasonable steps to protect your information online and offline. The whole site uses an encrypted connection: look for the lock icon and "https" at the start of the address in your browser. Quote requests are stored behind a firewall in a password-protected system.',
          "Only employees who need your information to do their job, for example sales, billing or customer service, can see it.",
          "No website or system can be made perfectly secure. To the extent the law allows, we are not responsible for losses caused by attacks or failures beyond our reasonable control. Please don't send passwords, payment card numbers or other sensitive details through the form; we never ask for them there.",
        ],
      },
      {
        heading: "Children",
        body: ["This is a business website. It is not meant for children under 13, and we do not knowingly collect information from them."],
      },
      {
        heading: "Website disclaimer",
        body: [
          `We work hard to keep the information on this site accurate and reliable, but mistakes can happen. The site and everything on it are provided "as is". ${co} makes no warranty of any kind, express or implied, about the site, including warranties of title, merchantability or fitness for a particular purpose, except any warranty the law does not allow us to exclude. Warranties for our machines, parts and services are the ones in your quote or contract, not this page.`,
          "We update the information, products, services and resources on this site from time to time and may do so without notice to past, current or future visitors. Specifications, photos and descriptions are for general information; your quote has the details for your order.",
          `${co} is not liable for any indirect, special, incidental or consequential damages arising from use of the information on this site.`,
        ],
      },
      {
        heading: "Links to other websites",
        body: [
          "This site links to websites we don't control, including our sister companies' sites. We make no promises about their accuracy, content or operation, and a link is not an endorsement, sponsorship or partnership. Their own privacy policies apply when you visit them.",
        ],
      },
      {
        heading: "Copyright and trademarks",
        body: [
          `All text, photos and images on this site belong to ${co}. All rights reserved. You may view and print them for your own personal or internal business use. Otherwise, they may not be copied, shared, displayed, reproduced or sent in any form without our written permission.`,
          ...(p.trademarks ?? []),
        ],
      },
      {
        heading: "Changes to this policy",
        body: [`This policy may change from time to time. We will post every update on this page and change the date. Last updated: ${PRIVACY_UPDATED}.`],
      },
      {
        heading: "Contact us",
        body: [`Questions about this policy or your information, or think we aren't following it? Please tell us right away: ${reach}.`],
      },
    ],
    toReview: [
      `${p.name} to read this draft and confirm it matches how you handle customer information`,
      "Have your lawyer or advisor look it over: this is a plain-English starting point, not legal advice",
      "Confirm you're happy to email people who contacted you about news unless they opt out",
      ...(p.email ? [] : ["An email address for privacy questions (phone and mail only for now)"]),
      "Remove this box once approved",
    ],
  };
}
