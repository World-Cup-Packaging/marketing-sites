// Keeps every "Get a quote" form in the editor (Quote requests) and emails it: parts requests to the parts address,
// everything else to sales.
import config from "@payload-config";
import { getPayload } from "payload";
import { buildQuoteEmail } from "./quote-email";
import { serverUrl } from "./site";

const LIMIT_PER_HOUR = 5;
const clip = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);

export type QuoteRequest = {
  siteName: string; name: string; companyName: string; phone: string; email: string; answers: Record<string, string>;
  message: string; page: string;
  /** A scrambled code for the sender's connection, never the address itself. */
  ipHash: string;
  spamReason: string;
};

/** Returns true when the request is safely stored. A failed email never loses a request: the reason is noted on it. */
export async function saveQuoteRequest(q: QuoteRequest): Promise<boolean> {
  try {
    const payload = await getPayload({ config });
    const answers: Record<string, string> = {};
    for (const [k, v] of Object.entries(q.answers).slice(0, 20)) answers[clip(k, 100)] = clip(v, 500);
    const row = {
      name: clip(q.name, 200), companyName: clip(q.companyName, 200), phone: clip(q.phone, 200), email: clip(q.email, 200),
      message: clip(q.message, 2000), page: clip(q.page, 500),
    };

    // Spam is still saved (marked Spam) so nothing real is ever lost, but it isn't emailed.
    let spamReason = clip(q.spamReason, 200);
    if (!spamReason && q.ipHash) {
      const recent = await payload.count({
        collection: "quote-requests",
        where: { and: [{ ipHash: { equals: q.ipHash } }, { createdAt: { greater_than: new Date(Date.now() - 3600_000).toISOString() } }] },
      });
      if (recent.totalDocs >= LIMIT_PER_HOUR) spamReason = `More than ${LIMIT_PER_HOUR} requests in an hour from one sender`;
    }
    if (!spamReason && (row.message.match(/https?:\/\/|www\./gi) ?? []).length > 2) spamReason = "Message is mostly links";

    const doc = await payload.create({
      collection: "quote-requests",
      data: { ...row, answers, need: answers["I need"] ?? "", ipHash: q.ipHash, spamReason, status: spamReason ? "spam" : "new" },
    });
    if (spamReason) return true;

    let emailedTo = "";
    let emailProblem = "";
    try {
      const settings = await payload.findGlobal({ slug: "site-settings" });
      const list = (s?: string | null) => (s ?? "").split(",").map((x) => x.trim()).filter(Boolean);
      const parts = answers["I need"] === "Parts" ? list(settings.partsEmail) : [];
      const to = parts.length ? parts : list(settings.quoteEmail); // no parts address set: sales gets it
      if (!to.length) emailProblem = "No email address set (Settings > Quote request emails).";
      else if (!process.env.RESEND_API_KEY) emailProblem = "Email sending isn't set up yet.";
      else {
        const mail = buildQuoteEmail({ siteName: q.siteName, ...row, answers, editorLink: `${serverUrl()}/admin/collections/quote-requests/${doc.id}` });
        await payload.sendEmail({ to, subject: mail.subject, text: mail.text, html: mail.html, replyTo: mail.replyTo });
        emailedTo = to.join(", ");
      }
    } catch (e) {
      emailProblem = clip((e as Error).message, 300) || "The email service refused it.";
    }
    if (emailProblem) payload.logger.error(`Quote request ${doc.id} saved but not emailed: ${emailProblem}`);
    await payload.update({ collection: "quote-requests", id: doc.id, data: { emailedTo, emailProblem } })
      .catch((e) => payload.logger.error({ err: e, msg: `Quote request ${doc.id}: could not note its email result` }));
    return true;
  } catch (e) {
    console.error("QUOTE REQUEST NOT SAVED:", (e as Error).message);
    return false;
  }
}
