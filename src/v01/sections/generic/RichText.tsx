import type { Surface } from "../../content/types";
import { cx } from "../../lib/cx";
import p from "../../ui/primitives.module.css";
import { Section } from "../../ui/Section";
import s from "./RichText.module.css";

export type RichTextContent = {
  label?: string;
  headline?: string;
  paragraphs: string[];
  surface: Surface;
};

/** Long-form copy. The headline holds the left column on wide screens; the paragraphs keep a reading measure. */
export function RichText({ content, id }: { content: RichTextContent; id?: string }) {
  const hasHead = Boolean(content.label || content.headline);
  return (
    <Section id={id} surface={content.surface} className={s.section}>
      <div className={cx(s.layout, !hasHead && s.solo)}>
        {hasHead && (
          <div className={s.head}>
            {content.label && <span className={cx(p.mono, s.label)}>{content.label}</span>}
            {content.headline && <h2 className={cx(p.display, s.headline)}>{content.headline}</h2>}
          </div>
        )}
        <div className={s.prose}>
          {content.paragraphs.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}
