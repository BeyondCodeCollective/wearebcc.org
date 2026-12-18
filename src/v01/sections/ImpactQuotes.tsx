"use client";

import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { usePathname } from "next/navigation";
import { useRef, useState, type TouchEvent } from "react";
import type { LearnerQuote, LinkRef } from "../content/types";
import { cx } from "../lib/cx";
import { Photo } from "../ui/Photo";
import p from "../ui/primitives.module.css";
import s from "./Impact.module.css";

/** The arrows' names, read out by a screen reader. */
export type QuoteWords = { previous: string; next: string };

type Props = {
  label: string;
  quotes: LearnerQuote[];
  link: LinkRef;
  /** The arrows' names in English, and in Spanish for the /es pages. */
  words: QuoteWords;
  wordsEs: QuoteWords;
};

/** How far a finger has to travel sideways before it counts as a swipe. */
const SWIPE = 48;

/**
 * The learner quotes. One reads exactly as the design's single quote. With more, they sit in one
 * cell (so the section never changes height) and the arrows, or a swipe, bring the next one in.
 */
export function ImpactQuotes({ label, quotes, link, words, wordsEs }: Props) {
  const [index, setIndex] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const say = /^\/es(\/|$)/.test(usePathname() ?? "") ? wordsEs : words;
  const many = quotes.length > 1;
  const step = (by: number) => setIndex((now) => (now + by + quotes.length) % quotes.length);

  function onTouchStart(event: TouchEvent) {
    const point = event.touches[0];
    touch.current = { x: point.clientX, y: point.clientY };
  }

  function onTouchEnd(event: TouchEvent) {
    const from = touch.current;
    touch.current = null;
    if (!from || !many) return;
    const point = event.changedTouches[0];
    const dx = point.clientX - from.x;
    // A mostly vertical move is the page scrolling, not a swipe.
    if (Math.abs(dx) < SWIPE || Math.abs(dx) < Math.abs(point.clientY - from.y) * 1.5) return;
    step(dx < 0 ? 1 : -1);
  }

  return (
    <div className={s.quotes} role={many ? "group" : undefined} aria-roledescription={many ? "carousel" : undefined} aria-label={many ? label : undefined}>
      <div className={s.bar}>
        <p className={cx(p.mono, s.label)}>{label}</p>
        {many && (
          <div className={s.pager}>
            <span className={cx(p.mono, s.count)} aria-hidden="true">
              {index + 1} / {quotes.length}
            </span>
            <button type="button" className={cx(p.button, p.ghost, s.step)} aria-label={say.previous} onClick={() => step(-1)}>
              <ArrowLeft size={18} weight="bold" aria-hidden="true" />
            </button>
            <button type="button" className={cx(p.button, p.ghost, s.step)} aria-label={say.next} onClick={() => step(1)}>
              <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <div className={s.stack} aria-live={many ? "polite" : undefined} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {quotes.map((quote, at) => (
          <figure
            key={`${at} ${quote.attribution}`}
            className={s.quote}
            data-at={at === index ? "now" : at < index ? "before" : "after"}
            aria-hidden={at === index ? undefined : true}
            inert={at !== index}
          >
            {quote.image && <Photo image={quote.image} sizes="220px" priority={false} className={s.portrait} />}
            <blockquote className={s.words}>{quote.text}</blockquote>
            <figcaption className={cx(p.mono, s.caption)}>
              <span>{quote.attribution}</span>
              <a href={link.href} className={p.arrowLink}>
                {link.label}
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
