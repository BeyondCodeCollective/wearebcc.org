import { cx } from "../../lib/cx";
import p from "../../ui/primitives.module.css";
import { Section } from "../../ui/Section";
import s from "./StatsBand.module.css";

export type StatsBandContent = { headline: string; stats: { value: string; text: string }[] };

/** A headline and a row of big numbers, each with one line saying what it counts. */
export function StatsBand({ content, id }: { content: StatsBandContent; id?: string }) {
  return (
    <Section id={id} surface="ink" pad="lg">
      <h2 className={cx(p.display, s.headline)}>{content.headline}</h2>
      <dl className={s.stats}>
        {content.stats.map((stat) => (
          <div key={stat.value} className={s.stat}>
            <dt className={cx(p.display, s.value)}>{stat.value}</dt>
            <dd className={s.text}>{stat.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
