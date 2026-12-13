import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { BgcNewsList } from "../content/bgcNews";
import { Archive } from "../sections/news/Archive";
import { Breadcrumb } from "../sections/news/Breadcrumb";
import { Featured } from "../sections/news/Featured";
import { PageShell } from "../ui/PageShell";
import p from "../ui/primitives.module.css";
import { Section } from "../ui/Section";
import s from "./News.module.css";

type Props = { content: BgcNewsList; /** The archive page opens with its breadcrumb and no featured story. */ archive?: boolean };

/** News on wearebgc.org: the news page (featured story, then a filterable list) and its archive. Made of the same sections as the bcc News page, without its press and newsletter rows. */
export function BgcNewsPage({ content, archive = false }: Props) {
  const [featured, ...rest] = content.posts;
  return (
    <PageShell header={content.header} footer={content.footer} className={`${s.page} ${s.pageBgc}`}>
      {archive ? (
        <Section id="top" pad="sm">
          <Breadcrumb content={content.breadcrumb} />
        </Section>
      ) : (
        <Featured breadcrumb={content.breadcrumb} cta={content.featured.cta} post={featured} />
      )}
      <Archive content={content.archive} posts={archive ? content.posts : rest} />
      {content.archiveLink && (
        <Section pad="sm">
          <a href={content.archiveLink.href} className={p.arrowLink}>
            {content.archiveLink.label} <ArrowRight aria-hidden="true" size={16} weight="regular" />
          </a>
        </Section>
      )}
    </PageShell>
  );
}
