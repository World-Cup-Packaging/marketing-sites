"use client";
import { useState } from "react";

export function BeforeAfter({ before, after }: { before: string; after: string }) {
  const [view, setView] = useState<"before" | "after">("before");
  return (
    <div>
      <div className="ph" style={{ minHeight: 340 }}>[{view === "before" ? before : after}]</div>
      <div className="toggle" role="group" aria-label="Show photo">
        <button type="button" aria-pressed={view === "before"} onClick={() => setView("before")}>Before</button>
        <button type="button" aria-pressed={view === "after"} onClick={() => setView("after")}>After</button>
      </div>
    </div>
  );
}
