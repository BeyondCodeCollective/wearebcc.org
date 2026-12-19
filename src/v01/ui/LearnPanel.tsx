import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { LearnMenu } from "../content/types";
import { cx } from "../lib/cx";
import type { LearnSession } from "../lib/learnSessions";
import p from "./primitives.module.css";
import s from "./LearnPanel.module.css";

/** "Jan 12" or "12 ene" as a month word and a day number. */
function dayParts(value: string) {
  const parts = value.split(" ");
  const num = parts.find((part) => /^\d+$/.test(part)) ?? "";
  return { num, month: parts.filter((part) => part !== num).join(" ") };
}

type Props = {
  menu: LearnMenu;
  sessions: LearnSession[];
  /** The phone menu shows the first few series only. */
  seriesLimit?: number;
  compact?: boolean;
};

/**
 * The two halves of the Learn menu: live sessions on one side, on-demand series on the other.
 * Used under the desktop nav and inside the phone menu. Sessions come from the Events source, so a
 * date that is not on the calendar is never shown.
 */
export function LearnPanel({ menu, sessions, seriesLimit, compact }: Props) {
  const series = seriesLimit ? menu.onDemand.series.slice(0, seriesLimit) : menu.onDemand.series;
  return (
    <div className={cx(s.panel, compact && s.compact)}>
      <section className={s.half} aria-label={menu.live.label}>
        <p className={cx(p.mono, s.label, s.liveLabel)} aria-hidden="true">
          {menu.live.label}
        </p>
        {!compact && <p className={s.blurb}>{menu.live.blurb}</p>}
        {sessions.length > 0 ? (
          <ul className={s.sessions}>
            {sessions.map((session) => (
              <li key={session.id}>
                <a href={session.href} className={s.session}>
                  <span className={cx(p.display, s.date)} aria-hidden="true">
                    <span className={s.month}>{dayParts(session.day.value).month}</span>
                    <span className={s.dayNum}>{dayParts(session.day.value).num}</span>
                  </span>
                  <span className={s.sessionText}>
                    <span className={cx(p.display, s.sessionTitle)}>{session.title}</span>
                    <span className={s.when}>{session.when}</span>
                    {!compact && <span className={s.sessionBlurb}>{session.blurb}</span>}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className={s.empty}>{menu.live.empty}</p>
        )}
        <ul className={cx(p.display, s.links)}>
          {[menu.live.every, menu.live.centers].map((link) => (
            <li key={link.label}>
              <a href={link.href} className={s.rowLink}>
                {link.label}
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className={cx(s.half, s.demand)} aria-label={menu.onDemand.label}>
        <p className={cx(p.mono, s.label)} aria-hidden="true">
          {menu.onDemand.label}
        </p>
        {!compact && <p className={s.blurb}>{menu.onDemand.blurb}</p>}
        <ul className={s.series}>
          {series.map((item) => (
            <li key={item.slug}>
              <a href={item.href} className={s.seriesLink}>
                <Image src={item.thumb} alt="" width={112} height={63} unoptimized className={s.thumb} />
                <span className={cx(p.display, s.seriesTitle)}>{item.title}</span>
              </a>
            </li>
          ))}
          <li>
            <a href={menu.onDemand.all.href} className={cx(p.display, s.all)}>
              {menu.onDemand.all.label}
              <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </a>
          </li>
        </ul>
        <a href={menu.onDemand.stuck.href} className={s.stuck}>
          {menu.onDemand.stuck.label}
        </a>
      </section>
    </div>
  );
}
