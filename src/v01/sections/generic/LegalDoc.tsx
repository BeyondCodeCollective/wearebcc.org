import type { ReactNode } from "react";
import { cx } from "../../lib/cx";
import p from "../../ui/primitives.module.css";
import { Section } from "../../ui/Section";
import s from "./LegalDoc.module.css";

export type LegalDocContent = {
  label?: string;
  title: string;
  updated?: string;
  items: { kind: "heading" | "subheading" | "paragraph" | "bullet"; text: string }[];
};

/** **bold** and [label](url), the only inline marks a legal document uses. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={index}>{bold[1]}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const external = /^https?:/.test(link[2]);
      return (
        <a key={index} href={link[2]} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {link[1]}
        </a>
      );
    }
    return part;
  });
}

/** A long legal text at reading width: the title block, then headings, paragraphs and bullet lists. */
export function LegalDoc({ content, id }: { content: LegalDocContent; id?: string }) {
  const nodes: ReactNode[] = [];
  for (let index = 0; index < content.items.length; index++) {
    const item = content.items[index];
    if (item.kind === "bullet") {
      const rows: string[] = [];
      while (content.items[index]?.kind === "bullet") rows.push(content.items[index++].text);
      index--;
      nodes.push(
        <ul key={index}>
          {rows.map((text, row) => (
            <li key={row}>{inline(text)}</li>
          ))}
        </ul>,
      );
    } else if (item.kind === "heading") nodes.push(<h2 key={index} className={p.mono}>{item.text}</h2>);
    else if (item.kind === "subheading") nodes.push(<h3 key={index}>{item.text}</h3>);
    else nodes.push(<p key={index}>{inline(item.text)}</p>);
  }
  return (
    <Section id={id} surface="paper" className={s.section}>
      <article className={s.article}>
        <header className={s.head}>
          {content.label && <span className={cx(p.mono, s.label)}>{content.label}</span>}
          <h1 className={cx(p.display, s.title)}>{content.title}</h1>
          {content.updated && <p className={s.updated}>{content.updated}</p>}
        </header>
        <div className={s.prose}>{nodes}</div>
      </article>
    </Section>
  );
}
