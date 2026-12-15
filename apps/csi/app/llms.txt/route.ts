// /llms.txt: a plain-text summary of CSI and its pages for AI assistants (ChatGPT, Claude,
// Perplexity and others), following the llms.txt convention. Built from the same content as
// the site, so it stays up to date when Carrie edits pages in the editor.
import { getCategories, getMachines, getPages } from "@sites/content/csi";
import { site } from "@/site.config";
import { absolute, clip } from "@/lib/seo";

export const revalidate = 3600;

export async function GET() {
  const [machines, categories, pages] = await Promise.all([getMachines(), getCategories(), getPages()]);
  const line = (title: string, path: string, about?: string) => `- [${title}](${absolute(path)})${about ? `: ${clip(about, 220)}` : ""}`;
  const section = (name: string) => pages.filter((p) => p.path === name || p.path.startsWith(`${name}/`));
  const { street, city, region, zip } = site.address;

  const text = [
    `# ${site.legalName}`,
    "",
    `> ${site.description}`,
    "",
    `${site.legalName} (CSI) builds new winders, coreless winders, bag machines and bag separators, rebuilds older machines (CSI and other makes), and supplies replacement and hard-to-find parts through its CSI-Parts division (https://www.csi-parts.com). Machines are quoted to order for each customer's film, roll size and line, so prices are not published.`,
    "",
    `- Address: ${street}, ${city}, ${region} ${zip}, USA`,
    `- Phone: ${site.phone}`,
    ...(site.email ? [`- Email: ${site.email}`] : []),
    `- Request a quote: ${absolute("/contact")}`,
    "",
    "## New machines",
    "",
    line("All new machines", "/machines", "Winders, bag machines and separators with specs and spec sheets."),
    ...categories.map((c) => line(c.name, `/machines/${c.slug}`, c.summary)),
    ...machines.map((m) => line(`${m.name}${m.model ? `, ${m.model}` : ""}`, `/machines/${m.slug}`, m.summary)),
    "",
    "## Rebuilds",
    "",
    line("Machine rebuilds and upgrades", "/rebuilds", "Rebuilds of winders, bag machines and separators: new wear parts, updated controls and safety."),
    ...section("rebuilds").map((p) => line(p.title, `/${p.path}`, p.summary)),
    "",
    "## Add-ons, service and parts",
    "",
    ...["add-ons", "service", "parts"].flatMap(section).map((p) => line(p.title, `/${p.path}`, p.summary)),
    "",
    "## Case studies and industries",
    "",
    ...["case-studies", "industries"].flatMap(section).map((p) => line(p.title, `/${p.path}`, p.summary)),
    "",
    "## Company",
    "",
    ...section("about").map((p) => line(p.title, `/${p.path}`, p.summary)),
    line("Get a quote", "/contact", "Tell CSI about your line and a salesperson will call you."),
    "",
  ].join("\n");

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
