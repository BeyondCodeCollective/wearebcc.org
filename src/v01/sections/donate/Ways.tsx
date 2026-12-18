import { ArrowRight, ArrowUpRight, Minus, Plus } from "@phosphor-icons/react/dist/ssr";
import type { WayParagraph, WaysContent } from "../../content/donate.types";
import type { Surface } from "../../content/types";
import { translate } from "../../i18n/localize";
import { cx } from "../../lib/cx";
import p from "../../ui/primitives.module.css";
import { Section } from "../../ui/Section";
import { InlineSignup, type InlineSignupWords } from "./InlineSignup";
import s from "./Ways.module.css";

type Props = { content: WaysContent; surface?: Surface };

/** A row link to "#signup" is the email sign-up itself, shown in the row. */
const isInlineSignup = (href: string) => href === "#signup";

/** The inline sign-up's own words. Translated here, on the server, so the dictionary stays out of the browser. */
const signupWords: InlineSignupWords = {
  email: "Email address",
  done: "You are on the list. We will write when the next cohort opens.",
  error: "That did not go through. Please try again.",
};
const signupWordsEs: InlineSignupWords = {
  email: translate(signupWords.email),
  done: translate(signupWords.done),
  error: translate(signupWords.error),
};

/** Sentence text where [label](/path) becomes a link. */
function Body({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)\s]+\))/g);
  return parts.map((part, index) => {
    const match = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    return match ? (
      <a key={index} href={match[2]} className={s.inline}>
        {match[1]}
      </a>
    ) : (
      part
    );
  });
}

function Paragraph({ paragraph }: { paragraph: WayParagraph }) {
  if ("lines" in paragraph) {
    return (
      <p>
        {paragraph.lines.map((line, index) => (
          <span key={line}>
            {line}
            {index < paragraph.lines.length - 1 && <br />}
          </span>
        ))}
      </p>
    );
  }
  return (
    <p>
      {paragraph.text.map((part) =>
        typeof part === "string" ? (
          part
        ) : (
          <a key={part.href} href={part.href}>
            {part.label}
          </a>
        ),
      )}
    </p>
  );
}

/** A headline beside ruled rows: links out, plain facts, or rows that open in place. */
export function Ways({ content, surface = "paper-warm" }: Props) {
  return (
    <Section id={content.id} surface={surface} pad="lg">
      <div className={s.layout}>
        <h2 className={cx(p.display, s.headline)}>
          {content.headline.map((line, index) => (
            <span key={line}>
              {line}
              {index < content.headline.length - 1 && <br />}
            </span>
          ))}
        </h2>
        <ul className={s.list}>
          {content.items.map((item) =>
            item.kind === "link" && isInlineSignup(item.link.href) ? (
              <li key={item.title} id="signup" className={cx(s.row, s.signupRow)}>
                <h3 className={cx(p.display, s.title)}>{item.title}</h3>
                <p className={s.note}>
                  <Body text={item.body} />
                </p>
                <InlineSignup label={item.link.label} source="beyond-the-music-inline" segment="hear about the next Beyond the Music cohort" words={signupWords} wordsEs={signupWordsEs} />
              </li>
            ) : item.kind === "link" ? (
              <li key={item.title} className={cx(s.row, s.linkRow)}>
                <h3 className={cx(p.display, s.title)}>{item.title}</h3>
                <p className={s.note}>
                  <Body text={item.body} />
                </p>
                <a
                  href={item.link.href}
                  className={p.arrowLink}
                  {...(item.link.external ? { target: "_blank", rel: "noopener" } : {})}
                >
                  {item.link.label}
                  {item.link.external ? (
                    <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                  ) : (
                    <ArrowRight size={16} weight="bold" aria-hidden="true" />
                  )}
                </a>
              </li>
            ) : item.kind === "text" ? (
              <li key={item.title} className={cx(s.row, s.textRow)}>
                <h3 className={cx(p.display, s.title)}>{item.title}</h3>
                <p className={s.note}>
                  <Body text={item.body} />
                </p>
              </li>
            ) : (
              <li key={item.title} className={s.row}>
                <details className={s.details}>
                  <summary className={s.summary}>
                    <span className={cx(p.display, s.title)}>{item.title}</span>
                    <Plus size={26} weight="regular" aria-hidden="true" className={s.plus} />
                    <Minus size={26} weight="regular" aria-hidden="true" className={s.minus} />
                  </summary>
                  <div className={s.panel}>
                    {item.paragraphs.map((paragraph, index) => (
                      <Paragraph key={index} paragraph={paragraph} />
                    ))}
                  </div>
                </details>
              </li>
            ),
          )}
        </ul>
      </div>
    </Section>
  );
}
