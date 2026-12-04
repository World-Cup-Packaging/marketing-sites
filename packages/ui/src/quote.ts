import { saveQuoteRequest, type Company } from "@sites/data";
import type { FormField, QuoteState } from "./types";

/** Shared logic for each site's quote form server action. */
export async function handleQuote(company: Company, fields: FormField[], data: FormData): Promise<QuoteState> {
  if (String(data.get("website") ?? "") !== "") return { status: "sent" };
  const get = (k: string) => String(data.get(k) ?? "").trim().slice(0, 2000);
  const name = get("name");
  const contact = get("contact");
  if (!name || !contact) return { status: "error", message: "Please add your name and a phone number or email." };
  const answers: Record<string, string> = {};
  for (const f of fields) {
    if (!["name", "company", "contact", "message"].includes(f.name)) answers[f.label] = get(f.name);
  }
  const ok = await saveQuoteRequest({ company, name, company_name: get("company"), contact, answers, message: get("message"), page: get("page") });
  return ok ? { status: "sent" } : { status: "error", message: "Sorry, that did not go through. Please call us instead." };
}
