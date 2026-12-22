"use client";

import { RefreshRouteOnSave } from "@payloadcms/live-preview-react";
import { usePathname, useRouter } from "next/navigation";

/**
 * Shown only in preview mode. Says the page includes unpublished changes, and
 * reloads the page's content whenever the editor saves (so Live Preview follows along).
 */
export function PreviewBar() {
  const router = useRouter();
  const path = usePathname();
  return (
    <>
      <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={typeof window === "undefined" ? "" : window.location.origin} />
      <div
        role="status"
        style={{
          position: "fixed", left: 12, bottom: 12, zIndex: 1000, display: "flex", gap: 12, alignItems: "center",
          padding: "8px 14px", borderRadius: 999, background: "#111827", color: "#fff", fontSize: 13,
          boxShadow: "0 4px 14px rgba(0,0,0,.25)",
        }}
      >
        <span>Preview: showing unpublished changes</span>
        <a href={`/next/exit-preview?path=${encodeURIComponent(path)}`} style={{ color: "#93c5fd", textDecoration: "underline" }}>
          Exit preview
        </a>
      </div>
    </>
  );
}
