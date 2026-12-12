"use client";
import { useState } from "react";

type Shot = string | { src: string; alt: string };

/** Before/after toggle. Pass a label (placeholder) or a photo ({ src, alt }) for each side. */
export function BeforeAfter({ before, after, caption }: { before: Shot; after: Shot; caption?: string }) {
  const [view, setView] = useState<"before" | "after">("before");
  const shot = view === "before" ? before : after;
  return (
    <figure style={{ margin: 0 }}>
      {typeof shot === "string" ? (
        <div className="ph" style={{ minHeight: 340 }}>[{shot}]</div>
      ) : (
        <img className="photo ba-photo" src={shot.src} alt={shot.alt} width={1600} height={1200} loading="lazy" />
      )}
      <div className="toggle" role="group" aria-label="Show photo">
        <button type="button" aria-pressed={view === "before"} onClick={() => setView("before")}>Before</button>
        <button type="button" aria-pressed={view === "after"} onClick={() => setView("after")}>After</button>
      </div>
      {caption ? <figcaption className="small" style={{ marginTop: 12, color: "var(--on-dark-muted)" }}>{caption}</figcaption> : null}
    </figure>
  );
}
