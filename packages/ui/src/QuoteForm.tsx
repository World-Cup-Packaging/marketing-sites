"use client";
import { useActionState } from "react";
import type { FormField, QuoteState } from "./types";

type Action = (prev: QuoteState, data: FormData) => Promise<QuoteState>;

export function QuoteForm({ fields, action, submitLabel = "Request a call back", defaults = {} }: { fields: FormField[]; action: Action; submitLabel?: string; defaults?: Record<string, string> }) {
  const [state, formAction, pending] = useActionState(action, { status: "idle" } as QuoteState);
  if (state.status === "sent") {
    return (
      <div className="form-done" role="status">
        <h3 style={{ fontSize: 28, marginBottom: 10 }}>Thanks. We will be in touch within one business day.</h3>
        <p style={{ color: "var(--on-dark-muted)" }}>If it is urgent, give us a call.</p>
      </div>
    );
  }
  return (
    <form className="form" action={formAction}>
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
            <input name={f.name} type={f.type} placeholder={f.placeholder} autoComplete={f.autoComplete} required={f.required} defaultValue={defaults[f.name]} />
          )}
        </label>
      ))}
      {/* Hidden from people; bots that fill it in are ignored. */}
      <label className="hp" aria-hidden="true">Leave empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      {state.status === "error" ? <p className="form-error full" role="alert">{state.message}</p> : null}
      <div className="full">
        <button type="submit" className="btn btn-primary" disabled={pending}>{pending ? "Sending…" : submitLabel}</button>
      </div>
    </form>
  );
}
