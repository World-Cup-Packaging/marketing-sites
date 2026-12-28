"use client";
import { startTransition, useActionState, useEffect, useState } from "react";
import type { FormField, QuoteState } from "./types";

type Action = (prev: QuoteState, data: FormData) => Promise<QuoteState>;

export function QuoteForm({ fields, action, submitLabel = "Request a call back", defaults = {} }: { fields: FormField[]; action: Action; submitLabel?: string; defaults?: Record<string, string> }) {
  const [state, formAction, pending] = useActionState(action, { status: "idle" } as QuoteState);
  // When the form appeared (a spam check) and which page sent the visitor here (so sales knows what they were looking at).
  const [started, setStarted] = useState("");
  const [page, setPage] = useState("");
  useEffect(() => {
    setStarted(String(Date.now()));
    const here = window.location.pathname;
    let from = "";
    try {
      const r = document.referrer ? new URL(document.referrer) : null;
      if (r && r.origin === window.location.origin && r.pathname !== window.location.pathname) from = r.pathname;
    } catch {}
    setPage(from ? `${from} → ${window.location.pathname}` : here);
  }, []);
  // Phone or email: one is enough, so each is only required while the other is empty.
  const [reach, setReach] = useState({ phone: defaults.phone ?? "", email: defaults.email ?? "" });
  const required = (f: FormField) => f.required || (f.name === "phone" && !reach.email.trim()) || (f.name === "email" && !reach.phone.trim());
  if (state.status === "sent") {
    return (
      <div className="form-done" role="status">
        <h3 style={{ fontSize: 28, marginBottom: 10 }}>Thanks. We will be in touch within one business day.</h3>
        <p style={{ color: "var(--on-dark-muted)" }}>If it is urgent, give us a call.</p>
      </div>
    );
  }
  return (
    // sent by hand in the browser: React empties a form after its action, and a visitor with a typo shouldn't start over
    <form className="form" action={formAction} onSubmit={(e) => { e.preventDefault(); const data = new FormData(e.currentTarget); startTransition(() => formAction(data)); }}>
      {fields.map((f) => (
        <label key={f.name} className={f.full || f.type === "textarea" ? "full" : undefined}>
          {f.label}
          {f.type === "select" ? (
            <select name={f.name} required={f.required} defaultValue={defaults[f.name] ?? f.options?.[0]}>
              {f.options?.map((o) => (<option key={o}>{o}</option>))}
            </select>
          ) : f.type === "textarea" ? (
            <textarea name={f.name} rows={3} placeholder={f.placeholder} required={f.required} defaultValue={defaults[f.name]} />
          ) : (
            <input name={f.name} type={f.type} placeholder={f.placeholder} autoComplete={f.autoComplete} required={required(f)} defaultValue={defaults[f.name]}
              onChange={f.name === "phone" || f.name === "email" ? (e) => setReach({ ...reach, [f.name]: e.target.value }) : undefined} />
          )}
        </label>
      ))}
      <input type="hidden" name="started" value={started} />
      <input type="hidden" name="page" value={page} />
      {/* Hidden from people; bots that fill it in are ignored. */}
      <label className="hp" aria-hidden="true">Leave empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      {state.status === "error" ? <p className="form-error full" role="alert">{state.message}</p> : null}
      <div className="full">
        <button type="submit" className="btn btn-primary" disabled={pending}>{pending ? "Sending…" : submitLabel}</button>
      </div>
    </form>
  );
}
