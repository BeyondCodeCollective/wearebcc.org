import Image from "next/image";
import type { SignupContent } from "../content/types";
import { cx } from "../lib/cx";
import p from "../ui/primitives.module.css";
import { Section } from "../ui/Section";
import { EventFacts } from "./events/EventFacts";
import { SignupForm } from "./SignupForm";
import s from "./Signup.module.css";

type Props = {
  content: SignupContent;
  id?: string;
  /** The Sign up page has no other headline, so its form carries the h1. */
  heading?: "h1" | "h2";
};

/**
 * Sign-up as a plain labeled form (Fonz, 2026-12-18). The fill-in sentence stays on Home. When the person came
 * from a named session or program, the form says which one before it asks anything.
 * Posts to the endpoint named in its content.
 */
export function Signup({ content, id, heading: Heading = "h2" }: Props) {
  const context = content.context;

  return (
    <Section id={id} surface="peach" pad="sm">
      <div className={s.inner}>
        <div className={s.copy}>
          <Heading className={cx(p.display, s.headline)}>
            {content.headline}
          </Heading>
          <p className={s.lede}>{content.lede}</p>
          {context && (
            <div className={s.context} data-surface="ink">
              <p className={s.contextLabel}>{context.label}</p>
              <p className={cx(p.display, s.contextTitle)}>{context.title}</p>
              {context.when && <p className={s.contextWhen}>{context.when}</p>}
              <EventFacts facts={context.facts} className={s.contextFacts} />
              <p className={s.contextNote}>{context.note}</p>
            </div>
          )}
        </div>

        <div className={s.formWrap}>
          <SignupForm content={content} />
        </div>

        {content.sticker && (
          <Image
            src={content.sticker.src}
            alt=""
            aria-hidden="true"
            width={260}
            height={260}
            sizes="160px"
            className={s.sticker}
          />
        )}
      </div>
    </Section>
  );
}
