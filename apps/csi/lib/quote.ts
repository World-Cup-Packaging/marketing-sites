// What the "Get a quote" buttons fill in on the quote form, depending on the page they're on.
import type { QuotePrefill } from "@sites/ui";
import type { Machine } from "@sites/content/csi";

export const machineQuote = (m: Machine): QuotePrefill => ({
  need: "A new machine",
  machine: m.type,
  message: `I'm interested in the ${m.name}, ${m.model}.`,
});

const rebuildMachine: Record<string, string> = { winders: "Other", "bag-machines": "Bag machine", separators: "Separator" };

export function pageQuote(path: string, title: string): QuotePrefill {
  const [section, sub] = path.split("/");
  if (path === "rebuilds/loaner-program") return { need: "A loaner while we rebuild", message: "I'd like to ask about the Rebuilding Loaner Program." };
  if (section === "rebuilds") return { need: "A rebuild or upgrade", ...(sub && rebuildMachine[sub] && rebuildMachine[sub] !== "Other" ? { machine: rebuildMachine[sub] } : {}), message: `I'd like a quote on: ${title.toLowerCase()}.` };
  if (section === "add-ons") return { need: "An add-on or safety upgrade", ...(sub ? { message: `I'd like to ask about ${title.toLowerCase()}.` } : {}) };
  if (section === "service") return { need: "Service or support", ...(sub ? { message: `I'd like to ask about ${title.toLowerCase()}.` } : {}) };
  if (section === "parts") return { need: "Parts" };
  if (section === "case-studies" && sub) return { message: `I read the ${title} case study and would like to talk.` };
  if (section === "industries" && sub) return { message: `We're in ${title.toLowerCase()}.` };
  return {};
}
