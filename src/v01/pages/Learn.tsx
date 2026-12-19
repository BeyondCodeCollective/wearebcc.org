import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { FooterContent, HeaderContent, LearnMenu } from "../content/types";
import { cx } from "../lib/cx";
import type { LearnSession } from "../lib/learnSessions";
import p from "../ui/primitives.module.css";
import { PageShell } from "../ui/PageShell";
import { Section } from "../ui/Section";
import s from "../sections/learn/Learn.module.css";

export type LearnPageContent = {
  header: HeaderContent;
  footer: FooterContent;
  eyebrow: string;
  headline: string;
  lede: string;
  menu: LearnMenu;
  liveHeadline: string;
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
  const session = sessions[0];
  return (
    <PageShell header={content.header} footer={content.footer}>
      <Section id="top" surface="cobalt" pad="lg">
        <div className={s.hero}>
          <h1 className={cx(p.display, s.headline)}>{content.headline}</h1>
          <p className={s.lede}>{content.lede}</p>
        </div>
        <ul className={s.row} style={{ "--n": menu.onDemand.series.length + (session ? 1 : 0) } as React.CSSProperties}>
          {session && (
            <li className={s.cell} style={{ "--i": 0 } as React.CSSProperties}>
              <a href={session.href} className={cx(s.chip, s.seat)}>
                <span className={cx(p.display, s.seatDate)}>
                  <span className={s.seatMonth}>{session.day.value.replace(/\d+/, "").trim()}</span>
                  <span className={s.seatDay}>{session.day.value.replace(/\D/g, "")}</span>
                </span>
                <span className={cx(p.display, s.seatTitle)}>{session.title}</span>
              </a>
            </li>
          )}
          {menu.onDemand.series.map((item, i) => (
            <li key={item.slug} className={s.cell} style={{ "--i": i + 1 } as React.CSSProperties}>
              <a href={item.href} className={s.chip} aria-label={item.title}>
                <Image src={item.thumb} alt="" width={320} height={240} unoptimized className={s.chipImg} />
                <span className={s.play} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="14" height="14" focusable="false"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="live" surface="lemon" pad="default">
        <div className={s.head}>
          <h2 className={cx(p.display, s.h2)}>{menu.live.label}</h2>
          <p className={s.sub}>{menu.live.blurb}</p>
        </div>
        {sessions.map((session) => (
          <div key={session.id} className={s.card}>
            <span className={cx(p.display, s.date)}>
              <span className={s.month}>{session.day.value.replace(/\d+/, "").trim()}</span>
              <span className={s.dayNum}>{session.day.value.replace(/\D/g, "")}</span>
              <span className={s.weekday}>{session.day.eyebrow}</span>
            </span>
            <div className={s.cardText}>
              <p className={cx(p.mono, s.format)}>{session.when}</p>
              <h3 className={cx(p.display, s.cardTitle)}>{session.title}</h3>
              <p className={s.cardBlurb}>{session.blurb}</p>
            </div>
            <a href={session.href} className={cx(p.button, p.ink, s.cardCta)}>
              {session.cta}
              <ArrowRight size={16} weight="bold" aria-hidden="true" />
            </a>
          </div>
        ))}
        <div className={s.foot}>
          {sessions.length === 0 && <p className={s.empty}>{menu.live.empty}</p>}
          <a href={menu.live.every.href} className={cx(p.mono, s.every)}>
            {menu.live.every.label}
            <ArrowRight size={16} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </Section>

      <Section id="on-demand" surface="paper" pad="default" rule="top">
        <div className={s.head}>
          <h2 className={cx(p.display, s.h2)}>{menu.onDemand.label}</h2>
          <p className={s.sub}>
            {menu.onDemand.blurb} <a href={menu.onDemand.stuck.href}>{menu.onDemand.stuck.label}</a>
          </p>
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
