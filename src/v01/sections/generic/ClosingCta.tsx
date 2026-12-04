import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { LinkRef, Surface } from "../../content/types";
import { cx } from "../../lib/cx";
import p from "../../ui/primitives.module.css";
import { Section } from "../../ui/Section";
import s from "./ClosingCta.module.css";

export type ClosingCtaContent = {
  headline: string;
  body?: string;
  cta: LinkRef;
  surface: Surface;
};

const DARK = new Set<Surface>(["ink", "navy", "cobalt", "forest", "crimson"]);

/** The last ask on a page: a headline that fills the band, one line of copy and one button. */
export function ClosingCta({ content, id }: { content: ClosingCtaContent; id?: string }) {
  return (
    <Section id={id} surface={content.surface} pad="none" className={s.section}>
      <div className={s.layout}>
        <h2 className={cx(p.display, s.headline)}>{content.headline}</h2>
        <div className={s.side}>
          {content.body && <p className={s.body}>{content.body}</p>}
          <a href={content.cta.href} className={cx(p.button, p.lg, DARK.has(content.surface) ? p.cream : p.ink)}>
            {content.cta.label}
            <ArrowRight aria-hidden="true" size={18} weight="bold" />
          </a>
        </div>
      </div>
    </Section>
  );
}
