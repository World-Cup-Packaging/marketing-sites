import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { saveQuoteRequest, type Company } from "@sites/data";
import type { FormField, QuoteState } from "./types";

/** Anyone filling the form faster than this is almost certainly a bot. */
const MIN_SECONDS = 3;

/** Shared logic for each site's quote form server action. */
export async function handleQuote(company: Company, fields: FormField[], data: FormData): Promise<QuoteState> {
  // Spam check 1: the hidden "website" box. People never see it; bots fill it in. Dropped quietly.
  if (String(data.get("website") ?? "") !== "") return { status: "sent" };
  const get = (k: string) => String(data.get(k) ?? "").trim().slice(0, 2000);
  const name = get("name");
  const contact = get("contact");
  if (!name || !contact) return { status: "error", message: "Please add your name and a phone number or email." };
  if (!/@/.test(contact) && (contact.match(/\d/g) ?? []).length < 7) {
    return { status: "error", message: "Please add a phone number or email so we can reach you." };
  }
  const answers: Record<string, string> = {};
  for (const f of fields) {
    if (!["name", "company", "contact", "message"].includes(f.name)) answers[f.label] = get(f.name);
  }

  // Spam check 2: how long the form was open. Too fast (or not filled in a browser) = marked spam, still kept.
  const started = Number(get("started"));
  const seconds = started ? (Date.now() - started) / 1000 : NaN;
  const spamReason = !started ? "Form wasn't filled in a normal browser" : seconds < MIN_SECONDS ? `Sent ${seconds.toFixed(1)}s after the page opened` : "";

  // Spam check 3 (done by the editor): too many requests from one sender. We only send a scrambled code, never the address.
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0]?.trim() || h.get("x-real-ip") || "";
  const ipHash = ip ? createHash("sha256").update(`${process.env.QUOTE_INTAKE_SECRET ?? ""}:${ip}`).digest("hex").slice(0, 32) : "";

  const ok = await saveQuoteRequest({ company, name, company_name: get("company"), contact, answers, message: get("message"), page: get("page"), ipHash, spamReason });
  return ok ? { status: "sent" } : { status: "error", message: "Sorry, that did not go through. Please call us instead." };
}
