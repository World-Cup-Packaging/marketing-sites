import type { ReactNode } from "react";
import { QuoteForm } from "./QuoteForm";
import type { QuoteState, SiteConfig } from "./types";
import type { QuotePrefill } from "./prefill";

export function QuoteSection({ site, title, body, action, id = "quote", defaults }: { site: SiteConfig; title: string; body: ReactNode; action: (prev: QuoteState, data: FormData) => Promise<QuoteState>; id?: string; defaults?: QuotePrefill }) {
  return (
    <section id={id} className="section">
      <div className="wrap split" style={{ alignItems: "start" }}>
        <div>
          <h2 className="h2">{title}</h2>
          <p className="lead" style={{ marginBottom: 18 }}>{body}</p>
          <p style={{ fontSize: 18 }}>Rather talk now? <a href={site.phoneHref} style={{ fontWeight: 700 }}>{site.phone}</a></p>
        </div>
        <QuoteForm fields={site.quoteFields} action={action} defaults={defaults} />
      </div>
    </section>
  );
}
