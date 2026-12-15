"use client";
import { useAuth } from "@payloadcms/ui";
import { useState } from "react";

const box: React.CSSProperties = { border: "1px solid var(--theme-elevation-150)", borderRadius: 8, padding: "20px 24px", marginBottom: 24, background: "var(--theme-elevation-50)" };

/** Shown at the top of the editor's home screen. */
export function Welcome() {
  const { user } = useAuth<{ roles?: string[] }>();
  const superAdmin = Boolean(user?.roles?.includes("super-admin"));
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [log, setLog] = useState<string[]>([]);

  async function load() {
    setState("busy");
    setLog([]);
    try {
      const res = await fetch("/api/load-starter-content", { method: "POST", credentials: "include" });
      const body = await res.json();
      setLog(body.log ?? [body.error ?? "Something went wrong."]);
      setState(res.ok ? "done" : "error");
    } catch (e) {
      setLog([(e as Error).message]);
      setState("error");
    }
  }

  return (
    <>
      <div style={box}>
        <h2 style={{ marginTop: 0 }}>Website editor</h2>
        <ol style={{ margin: 0, paddingLeft: 20, lineHeight: 1.7 }}>
          <li>Pick the website you want to edit with the <b>Website</b> menu on the left.</li>
          <li>Open <b>Pages</b>, <b>Machines</b>, <b>Homepage banner</b>, <b>Homepage</b>, <b>Rebuilds overview page</b> or <b>Menu</b> and click what you want to change.</li>
          <li>Press <b>Publish changes</b>. The live website updates within about a minute. <b>Save draft</b> keeps your changes without showing them.</li>
        </ol>
      </div>
      {superAdmin ? (
        <div style={box}>
          <h3 style={{ marginTop: 0 }}>Starting content</h3>
          <p>Copies what the websites show today (pages, machines, banner, homepage, menu, photos and spec sheets) into the editor. It only adds what&apos;s missing, so it&apos;s safe to press again. It takes a minute or two.</p>
          <button type="button" className="btn btn--style-primary btn--size-medium" disabled={state === "busy"} onClick={load}>
            {state === "busy" ? "Loading, please wait…" : "Load starting content"}
          </button>
          {log.length ? <ul style={{ marginBottom: 0 }}>{log.map((l) => (<li key={l}>{l}</li>))}</ul> : null}
        </div>
      ) : null}
    </>
  );
}
