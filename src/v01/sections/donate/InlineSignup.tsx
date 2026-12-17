"use client";

import { useId, useState, type SyntheticEvent } from "react";
import { cx } from "../../lib/cx";
import { subscribe } from "../../lib/subscribe";
import p from "../../ui/primitives.module.css";
import s from "./InlineSignup.module.css";

type Props = {
  /** The button's words. */
  label: string;
  /** Where the sign-up is recorded as coming from, and what the person asked for. */
  source: string;
  segment: string;
};

/** A one-field email sign-up that sits inside a row, so nobody has to leave the page. */
export function InlineSignup({ label, source, segment }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const id = useId();

  async function onSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const data = new FormData(event.currentTarget);
    setState("sending");
    const ok = await subscribe(
      { endpoint: "/api/subscribe", source },
      { email: String(data.get("email") ?? "").trim(), segment, website: String(data.get("website") ?? "") },
    );
    setState(ok ? "done" : "error");
  }

  return (
    <div className={s.wrap}>
      {state !== "done" && (
        <form className={s.form} onSubmit={onSubmit}>
          <label htmlFor={id} className={p.srOnly}>
            Email address
          </label>
          <input id={id} name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={s.input} />
          <div className={s.trap} aria-hidden="true">
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <button type="submit" className={cx(p.button, p.ink, s.submit)} aria-busy={state === "sending"} disabled={state === "sending"}>
            {label}
          </button>
        </form>
      )}
      <div role="status" aria-live="polite">
        {state === "done" && <p className={s.done}>You are on the list. We will write when the next cohort opens.</p>}
        {state === "error" && <p className={s.error}>That did not go through. Please try again.</p>}
      </div>
    </div>
  );
}
