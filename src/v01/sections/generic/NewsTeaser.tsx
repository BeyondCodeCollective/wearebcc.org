import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { ImageRef, LinkRef } from "../../content/types";
import { cx } from "../../lib/cx";
import { Photo } from "../../ui/Photo";
import p from "../../ui/primitives.module.css";
import { Section } from "../../ui/Section";
import s from "./NewsTeaser.module.css";

export type NewsTeaserContent = {
  headline: string;
  readLabel: string;
  viewAll: LinkRef;
  posts: { title: string; href: string; image?: ImageRef }[];
};

/** The newest posts of the site, as image-led teasers with a link to the full list. */
export function NewsTeaser({ content, id }: { content: NewsTeaserContent; id?: string }) {
  if (!content.posts.length) return null;
  return (
    <Section id={id} pad="lg">
      <div className={s.head}>
        <h2 className={cx(p.display, s.headline)}>{content.headline}</h2>
        <a href={content.viewAll.href} className={cx(p.button, p.ink)}>
          {content.viewAll.label}
          <ArrowRight size={18} weight="bold" aria-hidden="true" />
        </a>
      </div>
      <ul className={s.list}>
        {content.posts.map((post) => (
          <li key={post.href}>
            <a href={post.href} className={s.card}>
              {post.image && <Photo image={post.image} sizes="(min-width: 900px) 30vw, 100vw" className={s.photo} />}
              <span className={cx(p.display, s.title)}>{post.title}</span>
              <span className={cx(p.mono, s.read)}>
                {content.readLabel}
                <ArrowRight size={14} weight="bold" aria-hidden="true" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
