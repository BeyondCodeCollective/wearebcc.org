"use client";

import { useEffect } from "react";
import type { ProgramWaitlistContent } from "../content/types";
import { cx } from "../lib/cx";
import p from "../ui/primitives.module.css";
import { Section } from "../ui/Section";
import { SignupForm } from "./SignupForm";
import s from "./ProgramWaitlist.module.css";

type Props = { content: ProgramWaitlistContent; id?: string };

/**
 * The waitlist form on a program page: a heading that names the program, one line of facts, then the
 * same fields, handler and endpoint as /sign-up. Any link to "#waitlist" on the page scrolls here
 * (gently, unless the visitor asked for less motion) and puts the cursor in the first field.
 */
export function ProgramWaitlist({ content, id = "waitlist" }: Props) {
  useEffect(() => {
    const go = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a");
      if (!link || link.getAttribute("href") !== `#${id}`) return;
      const section = document.getElementById(id);
      if (!section) return;
      event.preventDefault();
      const calm = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      section.scrollIntoView({
        behavior: calm ? "auto" : "smooth",
        block: "start",
      });
      history.replaceState(null, "", `#${id}`);
      // Focus once the scroll has mostly landed, so the browser does not fight it.
      window.setTimeout(
        () =>
          section
            .querySelector<HTMLInputElement>("input:not([type=hidden])")
            ?.focus({ preventScroll: true }),
        calm ? 0 : 450,
      );
    };
    document.addEventListener("click", go);
    return () => document.removeEventListener("click", go);
  }, [id]);

  return (
    <Section
      id={id}
      surface="peach"
      pad="default"
      className={s.section}
      ariaLabelledBy={`${id}-heading`}
    >
      <div className={s.inner}>
        <div className={s.copy}>
          <h2 id={`${id}-heading`} className={cx(p.display, s.headline)}>
            {content.headline}
          </h2>
          <p className={s.lede}>{content.lede}</p>
          {content.facts.length > 0 && (
          <dl className={cx(p.mono, s.facts)}>
            {content.facts.map((fact) => (
              <div key={fact.label} className={s.fact}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          )}
        </div>
        <div className={s.form}>
          <SignupForm
            content={content.form}
            emailFirst={{ moreLabel: content.moreLabel }}
          />
        </div>
      </div>
    </Section>
  );
}
