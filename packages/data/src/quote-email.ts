// Builds and sends the "new quote request" email. Used by the website editor
// (apps/cms) right after it saves a request. Sending goes through Resend
// (resend.com), set up with RESEND_API_KEY. No outside library is needed.

export type QuoteEmailInput = {
  siteName: string;
  name: string;
  companyName: string;
  contact: string;
  answers: Record<string, string>;
  message: string;
  page: string;
  /** Link to this request inside the website editor. */
  editorLink?: string;
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

export function buildQuoteEmail(q: QuoteEmailInput) {
  const need = q.answers["I need"];
  const who = q.companyName ? `${q.name} (${q.companyName})` : q.name;
  const subject = `New quote request: ${who}${need ? `, ${need.toLowerCase()}` : ""}`.slice(0, 180);
  const rows: [string, string][] = [
    ["Name", q.name],
    ["Company", q.companyName],
    ["Phone or email", q.contact],
    ...Object.entries(q.answers),
    ["Message", q.message],
    ["Sent from page", q.page],
  ];
  const filled = rows.filter(([, v]) => v && v.trim() !== "" && v !== "Not sure yet");
  const text = [
    `New quote request from the ${q.siteName} website.`,
    "",
    ...filled.map(([k, v]) => `${k}: ${v}`),
    "",
    isEmail(q.contact) ? "Reply to this email to answer them directly." : "They left a phone number, so give them a call.",
    q.editorLink ? `See it in the website editor: ${q.editorLink}` : "",
  ].join("\n");
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#111">
<p>New quote request from the <b>${esc(q.siteName)}</b> website.</p>
<table cellpadding="6" style="border-collapse:collapse">${filled
    .map(([k, v]) => `<tr><td style="color:#555;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table>
<p>${isEmail(q.contact) ? "Reply to this email to answer them directly." : "They left a phone number, so give them a call."}</p>
${q.editorLink ? `<p><a href="${esc(q.editorLink)}">See it in the website editor</a></p>` : ""}
</div>`;
  return { subject, text, html, replyTo: isEmail(q.contact) ? q.contact : undefined };
}

/** Sends one email through Resend. Returns null when sent, or a short reason it wasn't. */
export async function sendEmail(opts: { apiKey: string; from: string; to: string[]; subject: string; text: string; html: string; replyTo?: string; apiBase?: string }): Promise<string | null> {
  try {
    const res = await fetch(`${opts.apiBase ?? "https://api.resend.com"}/emails`, {
      method: "POST",
      headers: { Authorization: `Bearer ${opts.apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: opts.from, to: opts.to, subject: opts.subject, text: opts.text, html: opts.html, ...(opts.replyTo ? { reply_to: opts.replyTo } : {}) }),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return null;
    return `Email service said ${res.status}: ${(await res.text()).slice(0, 300)}`;
  } catch (e) {
    return `Could not reach the email service: ${(e as Error).message}`;
  }
}
