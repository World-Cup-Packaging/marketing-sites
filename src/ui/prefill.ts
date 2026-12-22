import type { FormField } from "./types";

/** Answers to fill in on the quote form, keyed by form field name (e.g. need, machine, message). */
export type QuotePrefill = Record<string, string>;

/**
 * Link to the quote form with answers already filled in, so the customer types less.
 * Example: quoteHref({ need: "A new machine", machine: "Bag machine", message: "I'm interested in the Model 1801." })
 */
export function quoteHref(prefill?: QuotePrefill, base = "/contact"): string {
  const entries = Object.entries(prefill ?? {}).filter(([, v]) => v);
  if (!entries.length) return base;
  return `${base}?${new URLSearchParams(entries).toString()}`;
}

/** Reads prefill answers from the page address, keeping only real fields and valid dropdown choices. */
export function readPrefill(params: Record<string, string | string[] | undefined>, fields: FormField[]): QuotePrefill {
  const out: QuotePrefill = {};
  for (const f of fields) {
    const raw = params[f.name];
    const v = (Array.isArray(raw) ? raw[0] : raw)?.slice(0, 500);
    if (!v) continue;
    if (f.type === "select" && !f.options?.includes(v)) continue;
    out[f.name] = v;
  }
  return out;
}
