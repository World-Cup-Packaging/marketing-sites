import type { Endpoint } from "payload";
import { buildQuoteEmail, sendEmail } from "@sites/data/quote-email";

const env = process.env;
const LIMIT_PER_HOUR = 5;

type Body = {
  company?: string; name?: string; companyName?: string; contact?: string;
  answers?: Record<string, string>; message?: string; page?: string; ipHash?: string; spamReason?: string;
};

const clip = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);

/**
 * POST /api/quote-intake
 * The websites' servers send each "Get a quote" form here, with the shared
 * QUOTE_INTAKE_SECRET. It is saved to the Inbox, checked for spam, then emailed
 * to the address set on the website (Settings > Websites > Email quote requests to).
 */
export const quoteIntake: Endpoint = {
  path: "/quote-intake",
  method: "post",
  handler: async (req) => {
    const secret = env.QUOTE_INTAKE_SECRET;
    if (!secret || req.headers.get("x-quote-secret") !== secret) return Response.json({ error: "Not allowed." }, { status: 401 });
    const body = ((await req.json?.()) ?? {}) as Body;
    const company = clip(body.company, 40);
    const name = clip(body.name, 200);
    const contact = clip(body.contact, 200);
    if (!/^[a-z0-9-]+$/.test(company) || !name || !contact) return Response.json({ error: "Missing name, contact or website." }, { status: 400 });

    const { payload } = req;
    const tenant = (await payload.find({ collection: "tenants", where: { slug: { equals: company } }, limit: 1, overrideAccess: true })).docs[0];
    if (!tenant) return Response.json({ error: "Unknown website." }, { status: 400 });

    const answers: Record<string, string> = {};
    for (const [k, v] of Object.entries(body.answers ?? {}).slice(0, 20)) answers[clip(k, 100)] = clip(v, 500);
    const message = clip(body.message, 2000);
    const ipHash = clip(body.ipHash, 64);

    // Spam checks. Spam is still saved (marked Spam) so nothing real is ever lost, but it isn't emailed.
    let spamReason = clip(body.spamReason, 200);
    if (!spamReason && ipHash) {
      const recent = await payload.count({
        collection: "quote-requests",
        where: { and: [{ ipHash: { equals: ipHash } }, { createdAt: { greater_than: new Date(Date.now() - 3600_000).toISOString() } }] },
        overrideAccess: true,
      });
      if (recent.totalDocs >= LIMIT_PER_HOUR) spamReason = `More than ${LIMIT_PER_HOUR} requests in an hour from one sender`;
    }
    const links = (message.match(/https?:\/\/|www\./gi) ?? []).length;
    if (!spamReason && links > 2) spamReason = "Message is mostly links";

    const doc = await payload.create({
      collection: "quote-requests",
      overrideAccess: true,
      data: {
        tenant: tenant.id,
        status: spamReason ? "spam" : "new",
        name, companyName: clip(body.companyName, 200), contact,
        need: answers["I need"] ?? "", answers, message, page: clip(body.page, 500),
        ipHash, spamReason,
      } as never,
    });

    let emailedTo = "";
    let emailProblem = "";
    const to = String((tenant as { quoteEmail?: string | null }).quoteEmail ?? "").split(",").map((s) => s.trim()).filter(Boolean);
    if (!spamReason) {
      if (!to.length) emailProblem = "No email address set for this website (Settings > Websites).";
      else if (!env.RESEND_API_KEY) emailProblem = "Email sending isn't set up yet (RESEND_API_KEY missing).";
      else {
        const server = env.NEXT_PUBLIC_SERVER_URL?.replace(/\/+$/, "");
        const mail = buildQuoteEmail({
          siteName: tenant.name, name, companyName: clip(body.companyName, 200), contact, answers, message, page: clip(body.page, 500),
          editorLink: server ? `${server}/admin/collections/quote-requests/${doc.id}` : undefined,
        });
        const problem = await sendEmail({
          apiKey: env.RESEND_API_KEY, apiBase: env.RESEND_API_BASE,
          from: env.QUOTE_EMAIL_FROM || "Website quote requests <onboarding@resend.dev>",
          to, ...mail,
        });
        if (problem) emailProblem = problem;
        else emailedTo = to.join(", ");
      }
      if (emailProblem) payload.logger.error(`Quote request ${doc.id} saved but not emailed: ${emailProblem}`);
      await payload.update({ collection: "quote-requests", id: doc.id, data: { emailedTo, emailProblem } as never, overrideAccess: true });
    }

    return Response.json({ saved: true, id: doc.id, emailed: Boolean(emailedTo), spam: Boolean(spamReason) });
  },
};
