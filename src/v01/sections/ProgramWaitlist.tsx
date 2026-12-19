"use client";

import { useEffect } from "react";
import type { ProgramWaitlistContent } from "../content/types";
import { cx } from "../lib/cx";
import p from "../ui/primitives.module.css";
import { Section } from "../ui/Section";
import { HeroSignup } from "./HeroSignup";
import s from "./ProgramWaitlist.module.css";

type Props = { content: ProgramWaitlistContent; id?: string };

/**
 * A quiet second chance near the end of a program page, for the reader who scrolled the whole page
 * before deciding. The real sign-up is in the hero. This is email only, and it shows the thank-you
 * if the visitor already joined up top. A link to "#waitlist" jumps here at once (no gliding) and
 * puts the cursor in the field.
 */
export function ProgramWaitlist({ content, id = "waitlist" }: Props) {
  useEffect(() => {
    const go = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a");
      if (!link || link.getAttribute("href") !== `#${id}`) return;
      window.setTimeout(
        () =>
          document
            .getElementById(id)
            ?.querySelector<HTMLInputElement>("input[type=email]")
            ?.focus({ preventScroll: true }),
        0,
      );
    };
    document.addEventListener("click", go);
    return () => document.removeEventListener("click", go);
  }, [id]);

  return (
    <Section id={id} surface="peach" pad="default" className={s.section} ariaLabelledBy={`${id}-heading`}>
      <div className={s.inner}>
        <h2 id={`${id}-heading`} className={cx(p.display, s.headline)}>
          {content.headline}
        </h2>
        <HeroSignup content={content} details={false} />
      </div>
    </Section>
  );
}
