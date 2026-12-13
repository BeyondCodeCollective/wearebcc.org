import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { BeyondTheGameUpcomingContent } from "../../content/beyondTheGame.types";
import { cx } from "../../lib/cx";
import p from "../../ui/primitives.module.css";
import { Section } from "../../ui/Section";
import s from "./Upcoming.module.css";

type Props = { content: BeyondTheGameUpcomingContent; id?: string };

/** The programs on the way, grouped by quarter. Each card points to the sign-up further down. */
export function Upcoming({ content, id }: Props) {
  return (
    <Section id={id} surface="paper-warm" pad="none" ariaLabelledBy={`${id ?? "upcoming"}-title`} className={s.section}>
      <div className={s.head}>
        <div className={s.titleBlock}>
          <span className={cx(p.mono, s.eyebrow)}>{content.eyebrow}</span>
          <h2 id={`${id ?? "upcoming"}-title`} className={cx(p.display, s.headline)}>
            {content.headline.map((line, index) => (
              <span key={line}>
                {index > 0 && <br />}
                {line}
              </span>
            ))}
          </h2>
        </div>
        <p className={s.intro}>{content.intro}</p>
      </div>

      {content.groups.map((group) => (
        <div key={group.quarter} className={s.group} role="group" aria-label={group.label}>
          <div className={s.groupHead}>
            <span className={cx(p.display, s.quarter)}>{group.quarter}</span>
            <span className={s.rule} aria-hidden="true" />
          </div>
          <ul className={s.cards}>
            {group.programs.map((program) => {
              const titleId = `upcoming-${program.key}`;
              return (
                <li key={program.key} className={s.card}>
                  <span className={cx(p.mono, s.tag)}>{group.quarter}</span>
                  <h3 id={titleId} className={cx(p.display, s.name)}>
                    {program.name}
                  </h3>
                  <p className={s.summary}>{program.summary}</p>
                  {program.detail && <p className={s.detail}>{program.detail}</p>}
                  <a href={program.cta.href} aria-describedby={titleId} className={cx(p.button, p.ink, p.md, s.cta)}>
                    {program.cta.label}
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </Section>
  );
}
