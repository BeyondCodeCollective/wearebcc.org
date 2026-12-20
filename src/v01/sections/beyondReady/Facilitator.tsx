import type { BeyondReadyFacilitatorContent } from "../../content/beyondReady.types";
import { cx } from "../../lib/cx";
import { Photo } from "../../ui/Photo";
import p from "../../ui/primitives.module.css";
import { Section } from "../../ui/Section";
import s from "./Facilitator.module.css";

type Props = { content: BeyondReadyFacilitatorContent; id?: string };

/** Who leads the cohort. The photo column only appears once there is a photo. */
export function Facilitator({ content, id }: Props) {
  return (
    <Section id={id} surface="paper" pad="none" className={cx(s.section, content.photo && s.withPhoto)}>
      {content.photo && <Photo image={content.photo} sizes="(min-width: 900px) 20rem, 60vw" className={s.photo} />}
      <div className={s.text}>
        <p className={cx(p.mono, s.label)}>{content.label}</p>
        <h2 className={cx(p.display, s.name)}>{content.name}</h2>
        <p className={cx(p.mono, s.role)}>{content.title}</p>
        <p className={s.line}>{content.line}</p>
      </div>
    </Section>
  );
}
