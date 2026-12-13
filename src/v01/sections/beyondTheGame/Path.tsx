import type { CSSProperties } from "react";
import type { BeyondTheGamePathContent } from "../../content/beyondTheGame.types";
import { cx } from "../../lib/cx";
import p from "../../ui/primitives.module.css";
import { Section } from "../../ui/Section";
import d from "./deep.module.css";
import s from "./Path.module.css";

type Props = { content: BeyondTheGamePathContent; id?: string };

/** Route nodes sit evenly between x 110 and x 950 of the 1060-wide diagram. */
const nodeX = (index: number, count: number) => 110 + (count > 1 ? (index * 840) / (count - 1) : 0);

/** The wavy lemon route through every node, alternating its bend above and below the line. */
function routePath(count: number) {
  let d = `M${nodeX(0, count)} 120`;
  for (let i = 1; i < count; i++) {
    const a = nodeX(i - 1, count);
    const b = nodeX(i, count);
    const bend = i % 2 === 1 ? -90 : 90;
    d += ` C ${a + (b - a) * 0.35} ${120 + bend}, ${a + (b - a) * 0.65} ${120 + bend}, ${b} 120`;
  }
  return d;
}

/** The steps, along a wavy lemon route on wide screens and a numbered list on narrow ones. */
export function Path({ content, id }: Props) {
  const lastIndex = content.steps.length - 1;

  return (
    <Section id={id} surface="cobalt" pad="none" className={cx(s.section, d.deep)}>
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

      <div className={s.route}>
        <svg viewBox="0 0 1060 240" role="img" aria-label={content.diagramLabel} className={s.svg}>
          <path d={routePath(content.steps.length)} className={s.line} />
          {content.steps.map((step, index) => {
            const x = nodeX(index, content.steps.length);
            const upcoming = index === lastIndex && step.upcoming;
            return (
              <g key={step.kicker}>
                <circle cx={x} cy="120" r="26" className={upcoming ? s.dotUpcoming : s.dot} />
                <text x={x} y="133" textAnchor="middle" fontSize="36" className={upcoming ? s.numUpcoming : s.num}>
                  {index + 1}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <ol className={s.steps} style={{ "--steps": content.steps.length } as CSSProperties}>
        {content.steps.map((step, index) => (
          <li key={step.kicker} className={cx(s.step, step.upcoming && s.upcoming)}>
            <span className={cx(p.display, s.badge, step.upcoming && s.badgeUpcoming)} aria-hidden="true">
              {index + 1}
            </span>
            <div className={s.stepText}>
              <span className={cx(p.display, s.kicker)}>{step.kicker}</span>
              <h3 className={cx(p.display, s.title)}>{step.title}</h3>
              <p className={s.body}>{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
