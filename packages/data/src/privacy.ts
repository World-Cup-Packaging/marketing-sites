// Draft privacy policy text, shared by the three sites. Each company is separate,
// so every page is written in that company's own name ("we" = that company only).
// This is a plain-English starting draft for the owners to review. It is not legal advice.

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
  const domain = p.url.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  const addr = `${p.address.street}, ${p.address.city}, ${p.address.region} ${p.address.zip}`;
  const reach = p.email ? `email ${p.email}, call ${p.phone}, or write to us at ${addr}` : `call ${p.phone} or write to us at ${addr}`;

  return {
    title: "Privacy policy",
    summary: `How ${p.name} handles the information you share through ${domain}. In short: we use it to answer you, and we don't sell it.`,
    updated: PRIVACY_UPDATED,
    sections: [
      {
        heading: "Who we are",
        body: [
          `This website, ${domain}, is run by ${p.legalName} ("${p.name}", "we", "us"), ${addr}. This policy covers this website only. It explains what information we collect here, why, and the choices you have.`,
        ],
      },
      {
        heading: "What we collect",
        body: ["When you ask for a quote or a call back, the form asks for:"],
        list: [
          "Your name and company",
          "A phone number or email address so we can reach you",
          `Details about your project, such as ${p.formAsks}`,
          "Anything else you choose to write in the message box",
          "Which page of the site you sent the form from, so we know what you were looking at",
        ],
      },
      {
        heading: "What is recorded automatically",
        body: [
          "Like most websites, the company that hosts this site keeps short-term technical logs: your IP address, browser type, the pages requested and the time. These are used to keep the site running and secure.",
          "To block spam, we save a scrambled code made from your IP address alongside a quote request, not the address itself. We also note how long the form was open, because bots fill forms in faster than people do.",
        ],
      },
      {
        heading: "Cookies and analytics",
        body: [
          "This site does not use advertising or tracking cookies, and it does not use third-party analytics or ad networks. If that changes, we will update this page first.",
          "People who edit the website for us may get a cookie that lets them preview changes before they go live. Visitors never get it.",
        ],
      },
      {
        heading: "How we use your information",
        body: ["We use what you send us only:"],
        list: [
          "To answer your request, prepare a quote and follow up about your project",
          "To keep a record of our conversations with customers and prospects",
          "To protect the site and our inbox from spam and abuse",
          "To fix problems and improve the website",
        ],
      },
      {
        heading: "Who we share it with",
        body: [
          "We do not sell or rent your information, and we will not add you to a mailing list unless you ask us to.",
          "We share it only with the service providers that help us run this website, such as our website host, the database where quote requests are stored and the service that emails them to our team. They may use the information only to provide that service to us.",
          `We may also share information if the law requires it, to protect our rights or safety, or as part of a sale or merger of ${p.name}'s business. ${p.name} is its own company; we do not pass your request to other businesses, including companies we link to from this site.`,
        ],
      },
      {
        heading: "How long we keep it",
        body: [
          "We keep quote requests and messages for as long as we need them to work with you and to keep normal business records. Requests marked as spam are deleted from time to time. You can ask us to delete your information at any time.",
        ],
      },
      {
        heading: "Your choices",
        body: [
          `You can ask to see the information we hold about you, correct it, or have it deleted. To do that, ${reach}. We will answer within 30 days.`,
        ],
      },
      {
        heading: "Security",
        body: [
          "The site uses an encrypted connection (https), and quote requests are stored in a password-protected system that only our team can open. No system is perfectly secure, so please don't send passwords, payment card numbers or other sensitive details through the form.",
        ],
      },
      {
        heading: "Children",
        body: ["This is a business website. It is not meant for children under 13, and we do not knowingly collect information from them."],
      },
      {
        heading: "Links to other websites",
        body: ["This site links to other websites, including our sister companies. Their own privacy policies apply when you visit them."],
      },
      {
        heading: "Changes to this policy",
        body: [`If we change this policy, we will post the new version here and update the date. Last updated: ${PRIVACY_UPDATED}.`],
      },
      {
        heading: "Contact us",
        body: [`Questions about this policy or your information? ${reach.charAt(0).toUpperCase()}${reach.slice(1)}.`],
      },
    ],
    toReview: [
      `${p.name} to read this draft and confirm it matches how you handle customer information`,
      "Have your lawyer or advisor look it over: this is a plain-English starting point, not legal advice",
      ...(p.email ? [] : ["An email address for privacy questions (phone and mail only for now)"]),
      "Remove this box once approved",
    ],
  };
}
