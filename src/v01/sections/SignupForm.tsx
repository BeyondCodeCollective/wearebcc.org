"use client";

import { useId, useState, type SyntheticEvent } from "react";
import { CaretDown } from "@phosphor-icons/react";
import type { SignupContent } from "../content/types";
import { cx } from "../lib/cx";
import { subscribe } from "../lib/subscribe";
import p from "../ui/primitives.module.css";
import s from "./Signup.module.css";

function Select({
  id,
  name,
  options,
}: {
  id: string;
  name: string;
  options: string[];
}) {
  return (
    <span className={s.choice}>
      <select
        id={id}
        name={name}
        defaultValue={options[0]}
        className={cx(s.control, s.select)}
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <CaretDown weight="bold" aria-hidden="true" className={s.caret} />
    </span>
  );
}

/**
 * The labeled sign-up form and its success and error lines. One copy of the fields, the handler and
 * the endpoint, shared by the Sign up page and the waitlist section on a program page.
 */
export function SignupForm({
  content,
  emailFirst,
}: {
  content: SignupContent;
  /** Email and the button first, everything else tucked under an optional line. Email is the only required field either way. */
  emailFirst?: { moreLabel: string };
}) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );
  const uid = useId();
  const f = content.fields;
  const field = (name: string) => `${uid}-${name}`;
  const waitlist = content.waitlist;

  async function onSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    setState("sending");
    const ok = await subscribe(content.subscribe, {
      email: value("email"),
      firstName: value("firstName"),
      segment: value("interest"),
      zip: value("zip"),
      industry: value("industry"),
      language: value("language"),
      website: value("website"),
    });
    setState(ok ? "done" : "error");
  }

  const nameField = (
    <div className={s.field}>
      <label htmlFor={field("name")} className={s.label}>
        {f.name.label}
      </label>
      <input
        id={field("name")}
        name="firstName"
        type="text"
        autoComplete="given-name"
        placeholder={f.name.placeholder}
        className={s.control}
      />
    </div>
  );
  const emailField = (
    <div className={s.field}>
      <label htmlFor={field("email")} className={s.label}>
        {f.email.label}
      </label>
      <input
        id={field("email")}
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder={f.email.placeholder}
        className={s.control}
      />
    </div>
  );
  const choiceField = (
    <>
      {waitlist || content.fixedChoice ? (
        /* A waitlist is for one thing, so there is nothing to choose. */
        <input
          type="hidden"
          name="interest"
          value={waitlist?.choice ?? content.fixedChoice}
        />
      ) : (
        <div className={cx(s.field, s.wide)}>
          <label htmlFor={field("interest")} className={s.label}>
            {f.interest.label}
          </label>
          <Select
            id={field("interest")}
            name="interest"
            options={f.interest.options}
          />
        </div>
      )}
    </>
  );
  const zipField = (
    <div className={s.field}>
      <label htmlFor={field("zip")} className={s.label}>
        {f.zip.label}
      </label>
      <input
        id={field("zip")}
        name="zip"
        type="text"
        autoComplete="postal-code"
        inputMode="numeric"
        maxLength={10}
        placeholder={f.zip.placeholder}
        className={s.control}
      />
    </div>
  );
  const industryField = (
    <>
      {waitlist && (
        <div className={s.field}>
          <label htmlFor={field("industry")} className={s.label}>
            {waitlist.industry.label}
          </label>
          <input
            id={field("industry")}
            name="industry"
            type="text"
            autoComplete="organization-title"
            maxLength={80}
            placeholder={waitlist.industry.placeholder}
            className={s.control}
          />
        </div>
      )}
    </>
  );
  const languageField = (
    <div className={s.field}>
      <label htmlFor={field("language")} className={s.label}>
        {f.language.label}
      </label>
      <Select
        id={field("language")}
        name="language"
        options={f.language.options}
      />
    </div>
  );

  return (
    <div className={s.formWrap}>
      {state !== "done" && (
        <form
          aria-label={content.ariaLabel}
          onSubmit={onSubmit}
          className={s.form}
        >
          {emailFirst ? (
            <>
              <div className={s.emailRow}>
                {emailField}
                <button
                  type="submit"
                  className={cx(p.button, p.ink, p.xl, s.emailSubmit)}
                  aria-busy={state === "sending"}
                  disabled={state === "sending"}
                >
                  {content.submit}
                </button>
              </div>
              <details className={s.more}>
                <summary className={s.moreSummary}>
                  {emailFirst.moreLabel}
                </summary>
                <div className={s.fields}>
                  {nameField}
                  {choiceField}
                  {zipField}
                  {industryField}
                  {languageField}
                </div>
              </details>
            </>
          ) : (
            <div className={s.fields}>
              {nameField}
              {emailField}
              {choiceField}
              {zipField}
              {industryField}
              {languageField}
            </div>
          )}

          <div className={s.trap} aria-hidden="true">
            <input
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className={s.foot}>
            {!emailFirst && (
              <button
                type="submit"
                className={cx(p.button, p.ink, p.xl)}
                aria-busy={state === "sending"}
                disabled={state === "sending"}
              >
                {content.submit}
              </button>
            )}
            <p className={s.note}>{content.note}</p>
          </div>
        </form>
      )}

      <div role="status" aria-live="polite">
        {state === "done" && (
          <div className={s.done}>
            <p className={cx(p.display, s.doneTitle)}>
              {content.messages.success}
            </p>
            <p className={s.doneBody}>{content.messages.successBody}</p>
          </div>
        )}
        {state === "error" && (
          <p className={s.error}>{content.messages.error}</p>
        )}
      </div>
    </div>
  );
}
