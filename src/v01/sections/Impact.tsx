import type { ImpactContent } from "../content/types";
import { cx } from "../lib/cx";
import { translate } from "../i18n/localize";
import p from "../ui/primitives.module.css";
import { Section } from "../ui/Section";
import s from "./Impact.module.css";
import { ImpactQuotes, type QuoteWords } from "./ImpactQuotes";

type Props = { content: ImpactContent; id?: string };

/** The arrows' names. Translated here, on the server, so the dictionary stays out of the browser. */
const words: QuoteWords = { previous: "Previous quote", next: "Next quote" };
const wordsEs: QuoteWords = { previous: translate(words.previous), next: translate(words.next) };

/** Three headline results and the learner quotes, on forest. */
export function Impact({ content, id }: Props) {
  const { quote } = content;
  const first = { text: quote.text, attribution: quote.attribution, image: quote.image };
  return (
    <Section id={id} surface="forest">
      <h2 className={cx(p.display, s.headline)}>{content.headline}</h2>

      <ul className={cx(p.display, s.stats)}>
        {content.stats.map((stat) => (
          <li key={stat.value} className={s.stat}>
            <span className={s.value}>{stat.value}</span> {stat.text}
          </li>
        ))}
      </ul>

      <ImpactQuotes label={quote.label} quotes={[first, ...(quote.more ?? [])]} link={quote.link} words={words} wordsEs={wordsEs} />
    </Section>
  );
}
