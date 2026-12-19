"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CaretDown, List, X } from "@phosphor-icons/react";
import type { LinkRef, NavItem } from "../content/types";
import { cx } from "../lib/cx";
import type { LearnSession } from "../lib/learnSessions";
import { LearnPanel } from "./LearnPanel";
import p from "./primitives.module.css";
import s from "./MobileMenu.module.css";

type Props = {
  label: string;
  navLabel: string;
  nav: NavItem[];
  quickLinks?: LinkRef[];
  /** Upcoming live sessions for the Learn item. */
  sessions?: LearnSession[];
};

/**
 * The primary nav on small screens: a button that opens a panel under the header.
 * The language switch is not in here: it sits in the yellow bar, always in view.
 */
export function MobileMenu({ label, navLabel, nav, quickLinks, sessions = [] }: Props) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        ref={toggle}
        type="button"
        className={cx(p.mono, s.toggle)}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={s.toggleLabel}>{label}</span>
        {open ? <X size={16} weight="bold" aria-hidden="true" /> : <List size={16} weight="bold" aria-hidden="true" />}
      </button>

      <div
        id={panelId}
        className={s.panel}
        hidden={!open}
        // Following any link closes the panel, so an in-page jump is not left covered.
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        {quickLinks && (
          <ul className={cx(p.mono, s.quick)}>
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className={s.quickLink}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
        <nav aria-label={navLabel}>
          <ul className={s.list}>
            {nav.map((item) => (
              <li key={item.label} className={s.entry}>
                {item.learn ? (
                  <details className={s.group}>
                    <summary className={cx(p.title, s.heading)}>
                      {item.label}
                      <CaretDown size={18} weight="bold" aria-hidden="true" className={s.caret} />
                    </summary>
                    <div className={s.learn}>
                      <LearnPanel menu={item.learn} sessions={sessions} seriesLimit={3} compact />
                    </div>
                  </details>
                ) : item.children ? (
                  <details className={s.group}>
                    <summary className={cx(p.title, s.heading)}>
                      {item.label}
                      <CaretDown size={18} weight="bold" aria-hidden="true" className={s.caret} />
                    </summary>
                    <ul className={s.children}>
                      {item.children.map((child) => (
                        <li key={child.title}>
                          <a href={child.href} className={s.child}>
                            <span className={cx(p.display, s.childTitle)}>{child.title}</span>
                            <span className={s.childText}>{child.description}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <a href={item.href} className={cx(p.title, s.heading)}>
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}