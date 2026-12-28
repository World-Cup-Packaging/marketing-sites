// The "new quote request" email (sent by lib/quotes.ts right after a request is saved).

export type QuoteEmailInput = {
  siteName: string;
  name: string;
  companyName: string;
  phone: string;
  email: string;
  answers: Record<string, string>;
  message: string;
  page: string;
  /** Link to this request inside the website editor. */
  editorLink?: string;
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
export const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

export function buildQuoteEmail(q: QuoteEmailInput) {
  const howToReply = isEmail(q.email) ? "Reply to this email to answer them directly." : "They left a phone number, so give them a call.";
  const need = q.answers["I need"];
  const who = q.companyName ? `${q.name} (${q.companyName})` : q.name;
  const subject = `New quote request: ${who}${need ? `, ${need.toLowerCase()}` : ""}`.slice(0, 180);
  const rows: [string, string][] = [
    ["Name", q.name],
    ["Company", q.companyName],
    ["Phone", q.phone],
    ["Email", q.email],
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
    howToReply,
    q.editorLink ? `See it in the website editor: ${q.editorLink}` : "",
  ].join("\n");
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#111">
<p>New quote request from the <b>${esc(q.siteName)}</b> website.</p>
<table cellpadding="6" style="border-collapse:collapse">${filled
    .map(([k, v]) => `<tr><td style="color:#555;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table>
<p>${howToReply}</p>
${q.editorLink ? `<p><a href="${esc(q.editorLink)}">See it in the website editor</a></p>` : ""}
</div>`;
  return { subject, text, html, replyTo: isEmail(q.email) ? q.email : undefined };
}
