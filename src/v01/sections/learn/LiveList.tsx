"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { cx } from "../../lib/cx";
import type { LearnSession } from "../../lib/learnSessions";
import p from "../../ui/primitives.module.css";
import s from "./Learn.module.css";

const FIRST = 6;

type Props = { sessions: LearnSession[]; showAll: string };

/** The Live cards: the first six, then a button that opens the rest in place. */
export function LiveList({ sessions, showAll }: Props) {
  const [open, setOpen] = useState(false);
  const shown = open ? sessions : sessions.slice(0, FIRST);
  return (
    <>
      {shown.map((session) => (
        <div key={session.id} className={s.card}>
          <Image src={session.image} alt="" width={640} height={480} unoptimized className={s.photo} />
          <span className={cx(p.display, s.date)}>
            <span className={s.month}>{session.day.value.replace(/\d+/, "").trim()}</span>
            <span className={s.dayNum}>{session.day.value.replace(/\D/g, "")}</span>
            <span className={s.weekday}>{session.day.eyebrow}</span>
          </span>
          <div className={s.cardText}>
            <p className={cx(p.mono, s.format)}>{session.when}</p>
            <h3 className={cx(p.display, s.cardTitle)}>
              <a href={session.detailHref}>{session.title}</a>
            </h3>
            <p className={s.cardBlurb}>{session.blurb}</p>
          </div>
          <a href={session.href} className={cx(p.button, p.ink, s.cardCta)}>
            {session.cta}
            <ArrowRight size={16} weight="bold" aria-hidden="true" />
          </a>
        </div>
      ))}
      {!open && sessions.length > FIRST && (
        <div className={s.foot}>
          <button type="button" className={cx(p.button, p.ink)} onClick={() => setOpen(true)}>
            {showAll}
          </button>
        </div>
      )}
    </>
  );
}
