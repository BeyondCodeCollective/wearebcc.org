import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { CentersLocationsContent } from "../../content/centers.types";
import { routes } from "../../content/site";
import { translate } from "../../i18n/localize";
import { cx } from "../../lib/cx";
import p from "../../ui/primitives.module.css";
import { Section } from "../../ui/Section";
import s from "./Locations.module.css";

type Props = { content: CentersLocationsContent };

/** Every city as a huge word, solid where a Center is open, with what is known about it underneath. */
export function Locations({ content }: Props) {
  // The button is fixed here and its link is now the same absolute LXP URL in both languages, so it takes its language
  // from the "Live sessions" link already in the "elsewhere" line: translated there means Spanish here.
  const eventsLink = content.elsewhere.find((part) => typeof part !== "string" && part.href === routes.events);
  const spanish = typeof eventsLink === "object" && eventsLink.label !== "Live sessions";
  const eventsHref = routes.events;
  const eventsLabel = spanish ? translate("See upcoming events") : "See upcoming events";
  return (
    <Section surface="ink" pad="lg" className={s.section}>
      <h2 className={cx(p.display, s.headline)}>{content.headline}</h2>
      <ul className={s.list}>
        {content.cities.map((city) => (
          <li key={city.name} className={s.row}>
            <span className={cx(p.title, s.city, city.status === "soon" && s.outline)}>{city.name}</span>
            <span className={cx(p.mono, s.pill, city.status === "open" ? s.open : s.soon)}>{city.statusLabel}</span>
            <p className={s.detail}>{city.detail}</p>
            <a href={city.link.href} className={cx(p.arrowLink, s.link)}>
              {city.link.label}
              <ArrowRight weight="bold" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      <p className={s.elsewhere}>
        {content.elsewhere.map((part) =>
          typeof part === "string" ? (
            part
          ) : (
            <a key={part.href} href={part.href}>
              {part.label}
            </a>
          ),
        )}
      </p>
      {/* Mica, 2026-12-01: a button to the events page at the bottom of the city list. Fixed here so
          the CMS block needs no new field. */}
      <a href={eventsHref} className={cx(p.button, p.cream, p.lg, s.eventsCta)}>
        {eventsLabel}
        <ArrowRight weight="bold" aria-hidden="true" />
      </a>
    </Section>
  );
}
