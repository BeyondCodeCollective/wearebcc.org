import type { BeyondReadyProofContent } from "../../content/beyondReady.types";
import { cx } from "../../lib/cx";
import p from "../../ui/primitives.module.css";
import { Section } from "../../ui/Section";
import s from "./Proof.module.css";

type Props = { content: BeyondReadyProofContent; id?: string };

/** Learner words and the learners figure from other programs, labelled so nobody reads them as Field Ready results. */
export function Proof({ content, id }: Props) {
  return (
    <Section id={id} surface="paper" pad="none" className={s.section}>
      <p className={cx(p.mono, s.label)}>{content.label}</p>
      <div className={s.layout}>
        <div className={s.stat}>
          <span className={cx(p.display, s.value)}>{content.stat.value}</span>
          <span className={s.statText}>{content.stat.text}</span>
        </div>
        <ul className={s.quotes}>
          {content.quotes.map((quote) => (
            <li key={quote.attribution} className={s.quote}>
              <blockquote className={s.text}>{quote.text}</blockquote>
              <span className={cx(p.mono, s.who)}>{quote.attribution}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className={s.note}>{content.note}</p>
    </Section>
  );
}
