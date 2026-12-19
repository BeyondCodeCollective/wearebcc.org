"use client";

import { useEffect, useId, useState, type SyntheticEvent } from "react";
import type { ProgramWaitlistContent } from "../content/types";
import { cx } from "../lib/cx";
import { subscribe } from "../lib/subscribe";
import p from "../ui/primitives.module.css";
import s from "./HeroSignup.module.css";

const JOINED = "bcc:waitlist-joined";

type Props = {
  content: ProgramWaitlistContent;
  /** "dark" for a cobalt hero: the button turns lemon. */
  tone?: "light" | "dark";
  /** Offer the optional details once the email is in. The hero does, the quiet repeat lower down does not. */
  details?: boolean;
  className?: string;
  /** The anchor other pages link to (/field-ready#join). Opening that link lands the visitor ready to type. */
  anchor?: string;
};

/**
 * The program page sign-up: one email field and a Join button, right where the visitor lands. The
 * thank-you replaces the form in place, and the optional details open under it, with no scrolling
 * and no navigation. Same endpoint and source tag as the Sign up page.
 *
 * A second copy lower on the page hears about the first sign-up and shows the thank-you too, so a
 * visitor who already joined is never asked again.
 */
export function HeroSignup({ content, tone = "light", details = true, className, anchor }: Props) {
  const form = content.form;
  const uid = useId();
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [email, setEmail] = useState("");
  const [ready, setReady] = useState(false);
  const [extra, setExtra] = useState<"idle" | "sending" | "saved" | "error">("idle");

  useEffect(() => {
    const heard = (event: Event) => {
      if ((event as CustomEvent<string>).detail === form.subscribe.source && state !== "done") {
        setState("done");
      }
    };
    window.addEventListener(JOINED, heard);
    return () => window.removeEventListener(JOINED, heard);
  }, [form.subscribe.source, state]);

  // Arriving on #join (from Home, say): the field is in view, marked as the place to type, and on a
  // desktop the cursor is already in it. On a phone it is only marked, so the keyboard stays shut.
  useEffect(() => {
    if (!anchor) return;
    const open = () => {
      if (window.location.hash !== `#${anchor}`) return;
      const box = document.getElementById(anchor);
      const input = box?.querySelector<HTMLInputElement>("input[type=email]");
      if (!box || !input) return;
      // The browser has already jumped to the anchor, which can leave the headline above the fold.
      // If the field is in sight from the top of the page, show the page from the top; else bring it up.
      const fromTop = box.getBoundingClientRect().top + window.scrollY;
      const target = fromTop < window.innerHeight - 220 ? 0 : fromTop - window.innerHeight / 3;
      window.scrollTo({ top: target, behavior: "instant" });
      setReady(true);
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) input.focus({ preventScroll: true });
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [anchor]);

  const choice = form.waitlist?.choice ?? form.fixedChoice ?? "";

  async function onSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const data = new FormData(event.currentTarget);
    const value = String(data.get("email") ?? "").trim();
    setEmail(value);
    setState("sending");
    const ok = await subscribe(form.subscribe, {
      email: value,
      segment: choice,
      website: String(data.get("website") ?? ""),
    });
    setState(ok ? "done" : "error");
    if (ok) window.dispatchEvent(new CustomEvent(JOINED, { detail: form.subscribe.source }));
  }

  async function onDetails(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (extra === "sending") return;
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    setExtra("sending");
    const ok = await subscribe(form.subscribe, {
      email,
      firstName: value("firstName"),
      zip: value("zip"),
      industry: value("industry"),
      segment: choice,
      details_update: true,
    });
    setExtra(ok ? "saved" : "error");
  }

  const f = form.fields;
  const id = (name: string) => `${uid}-${name}`;

  return (
    <div id={anchor} className={cx(s.wrap, tone === "dark" && s.dark, ready && s.ready, className)} data-tone={tone}>
      {state !== "done" ? (
        <form onSubmit={onSubmit} aria-label={form.ariaLabel} className={s.form}>
          {ready && <p className={s.prompt}>Type your email, then press Join.</p>}
          <div className={s.row}>
            <label htmlFor={id("email")} className={s.srOnly}>
              {f.email.label}
            </label>
            <input
              id={id("email")}
              name="email"
              type="email"
              required
              autoComplete="email"
              inputMode="email"
              placeholder={f.email.placeholder}
              className={s.input}
            />
            <button
              type="submit"
              className={cx(p.button, tone === "dark" ? s.lemon : p.ink, p.lg, s.submit)}
              aria-busy={state === "sending"}
              disabled={state === "sending"}
            >
              Join
            </button>
          </div>
          <div className={s.trap} aria-hidden="true">
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          {state === "error" && <p className={s.error}>{form.messages.error}</p>}
        </form>
      ) : (
        <div role="status" aria-live="polite" className={s.done}>
          <p className={cx(p.display, s.doneTitle)}>{form.messages.success}</p>
          <p className={s.doneBody}>{form.messages.successBody}</p>
          {details && extra !== "saved" && (
            <form onSubmit={onDetails} className={s.more} aria-label={content.moreLabel}>
              <p className={s.moreLabel}>{content.moreLabel}</p>
              <div className={s.fields}>
                <input name="firstName" type="text" autoComplete="given-name" aria-label={f.name.label} placeholder={f.name.placeholder} className={s.input} />
                <input name="zip" type="text" inputMode="numeric" autoComplete="postal-code" maxLength={10} aria-label={f.zip.label} placeholder={f.zip.placeholder} className={s.input} />
                {form.waitlist && (
                  <input name="industry" type="text" maxLength={80} aria-label={form.waitlist.industry.label} placeholder={form.waitlist.industry.placeholder} className={s.input} />
                )}
              </div>
              <button type="submit" className={cx(p.button, p.ghost, p.md, s.save)} aria-busy={extra === "sending"} disabled={extra === "sending"}>
                Save details
              </button>
              {extra === "error" && <p className={s.error}>{form.messages.error}</p>}
            </form>
          )}
          {details && extra === "saved" && <p className={s.doneBody}>Saved. Thank you.</p>}
        </div>
      )}
    </div>
  );
}
