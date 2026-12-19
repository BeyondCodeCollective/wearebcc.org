import Image from "next/image";
import { ArrowRight, DoorOpen, RocketLaunch, Ticket } from "@phosphor-icons/react/dist/ssr";

const WHY_ICONS = [Ticket, DoorOpen, RocketLaunch];
import type { FooterContent, HeaderContent, LearnMenu } from "../content/types";
import { cx } from "../lib/cx";
import type { LearnSession } from "../lib/learnSessions";
import p from "../ui/primitives.module.css";
import { PageShell } from "../ui/PageShell";
import { Section } from "../ui/Section";
import s from "../sections/learn/Learn.module.css";
import { LiveList } from "../sections/learn/LiveList";

export type LearnPageContent = {
  header: HeaderContent;
  footer: FooterContent;
  eyebrow: string;
  headline: string;
  lede: string;
  why: { lead: string; body: string }[];
  menu: LearnMenu;
  liveHeadline: string;
  /** The button that opens the rest of the Live list. */
  showAll: string;
  onDemandHeadline: string;
  video: string;
  videos: string;
};

type Props = { content: LearnPageContent; sessions: LearnSession[] };

/**
 * Learn: one page for live sessions and on-demand series. Live lists what is on the calendar now,
 * read from the same source as Events. On demand links each series to the learn site's library.
 * No office hour times are shown: none are set.
 */
export function LearnPage({ content, sessions }: Props) {
  const { menu } = content;
  return (
    <PageShell header={content.header} footer={content.footer}>
      <Section id="top" surface="cobalt" pad="lg">
        <div className={s.hero}>
          <h1 className={cx(p.display, s.headline)}>{content.headline}</h1>
          <p className={s.lede}>{content.lede}</p>
        </div>
        <ul className={s.why}>
          {content.why.map((item, i) => {
            const Icon = WHY_ICONS[i % WHY_ICONS.length];
            return (
            <li key={item.lead} className={s.whyItem} style={{ ["--i" as string]: i }}>
              <span className={s.whyIcon} aria-hidden="true">
                <Icon size={36} weight="bold" />
              </span>
              <span className={s.whyText}>
              <span className={cx(p.display, s.whyLead)}>{item.lead}</span>
              <span className={s.whyBody}>{item.body}</span>
              </span>
            </li>
            );
          })}
        </ul>
      </Section>

      <Section id="live" surface="lemon" pad="default">
        <div className={s.head}>
          <h2 className={cx(p.display, s.h2)}>{menu.live.label}</h2>
          <p className={s.sub}>{menu.live.blurb}</p>
        </div>
        <LiveList sessions={sessions} showAll={content.showAll} />
        {sessions.length === 0 && (
          <div className={s.foot}>
            <p className={s.empty}>{menu.live.empty}</p>
          </div>
        )}
      </Section>

      <Section id="on-demand" surface="paper" pad="default" rule="top">
        <div className={s.head}>
          <h2 className={cx(p.display, s.h2)}>{menu.onDemand.label}</h2>
          <p className={s.sub}>{menu.onDemand.blurb}</p>
          <div className={s.actions}>
            <a href={menu.onDemand.join.href} className={cx(p.button, p.ink)}>
              {menu.onDemand.join.label}
              <ArrowRight size={16} weight="bold" aria-hidden="true" />
            </a>
            <a href={menu.onDemand.stuck.href} className={s.stuck}>
              <span className={s.stuckDot} aria-hidden="true" />
              {menu.onDemand.stuck.label}
              <ArrowRight size={16} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>
        <ul className={s.grid}>
          {menu.onDemand.series.map((item) => (
            <li key={item.slug}>
              <a href={item.href} className={s.tile}>
                <Image src={item.thumb} alt="" width={480} height={360} unoptimized className={s.thumb} />
                <span className={cx(p.mono, s.topic)}>
                  {item.topic} · {item.videos} {item.videos === 1 ? content.video : content.videos}
                </span>
                <span className={cx(p.display, s.tileTitle)}>{item.title}</span>
                <span className={s.tileBlurb}>{item.blurb}</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </PageShell>
  );
}
