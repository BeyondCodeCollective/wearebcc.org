import type { BeyondTheGameTeamContent } from "../../content/beyondTheGame.types";
import { cx } from "../../lib/cx";
import { Photo } from "../../ui/Photo";
import p from "../../ui/primitives.module.css";
import { Section } from "../../ui/Section";
import s from "./Team.module.css";

type Props = { content: BeyondTheGameTeamContent; id?: string };

/** First letter of the first and last word of a name. */
function initialsOf(name: string) {
  const words = name.split(/\s+/).filter(Boolean);
  return [words[0], words.length > 1 ? words[words.length - 1] : ""].map((w) => w?.[0] ?? "").join("").toUpperCase();
}

/** The people leading the program. */
export function Team({ content, id }: Props) {
  return (
    <Section id={id} surface="paper-warm" pad="none" rule="top" className={s.section}>
      <div className={s.layout}>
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
        <ul className={s.people}>
          {content.people.map((person) => (
            <li key={person.name} className={s.person}>
              {person.image ? (
                <Photo image={person.image} sizes="(min-width: 900px) 28vw, 46vw" className={s.photo} />
              ) : (
                // No photo: a neutral block with initials, the same square as the photos beside it.
                <div className={cx(s.photo, s.initials)} aria-hidden="true">
                  <span className={p.display}>{initialsOf(person.name)}</span>
                </div>
              )}
              <span className={cx(p.display, s.name)}>{person.name}</span>
              <span className={s.role}>{person.role}</span>
              <span className={s.bio}>{person.bio}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
