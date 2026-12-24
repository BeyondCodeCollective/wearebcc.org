import type { BeyondReadyWeekContent } from "../../content/beyondReady.types";
import { cx } from "../../lib/cx";
import p from "../../ui/primitives.module.css";
import { Section } from "../../ui/Section";
import s from "./Week.module.css";

type Props = { content: BeyondReadyWeekContent; id?: string };

/** The eight weeks as a table. On a phone each row stacks into a list item. */
export function Week({ content, id }: Props) {
  return (
    <Section id={id} surface="paper" pad="none" className={s.section}>
      <div className={s.head}>
        <h2 className={cx(p.display, s.headline)}>
          {content.headline.map((line, index) => (
            <span key={line}>
              {index > 0 && <br />}
              {line}
            </span>
          ))}
        </h2>
        <p className={s.intro}>{content.intro}</p>
      </div>

      {/* The roles are spelled out because the phone layout changes display, which can strip table semantics. */}
      <table className={s.table} role="table">
        <thead className={s.columns} role="rowgroup">
          <tr role="row">
            {[content.weekLabel, content.titleLabel, content.doLabel].map((label) => (
              <th key={label} className={p.mono} scope="col" role="columnheader">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {content.weeks.map((week) => (
            <tr key={week.number} className={s.row} role="row">
              <td className={cx(p.display, s.number)} role="cell">
                {week.number}
              </td>
              <th className={cx(p.display, s.title)} scope="row" role="rowheader">
                {week.title}
              </th>
              <td className={s.activity} role="cell">
                {week.activity}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className={s.closing}>{content.closing}</p>
    </Section>
  );
}
