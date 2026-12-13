"use client";

import { MapPin } from "@phosphor-icons/react";
import { useState } from "react";
import type { ImageRef } from "../../content/types";
import { cx } from "../../lib/cx";
import { Photo } from "../../ui/Photo";
import p from "../../ui/primitives.module.css";
import { Section } from "../../ui/Section";
import s from "./CityMap.module.css";

export type CityMapContent = {
  headline: string;
  lede?: string;
  image?: ImageRef;
  cities: { name: string; description: string; x: number; y: number }[];
};

/** A picture with a pin per city; a pin opens its city's note, and the cities are also listed below for anyone not using the pins. */
export function CityMap({ content, id }: { content: CityMapContent; id?: string }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <Section id={id} pad="lg" rule="top">
      <h2 className={cx(p.display, s.headline)}>{content.headline}</h2>
      {content.lede && <p className={s.lede}>{content.lede}</p>}
      <div className={s.map}>
        {content.image && <Photo image={content.image} sizes="(min-width: 1000px) 1100px, 100vw" className={s.photo} />}
        {content.cities.map((city) => (
          <button
            key={city.name}
            type="button"
            className={cx(s.pin, open === city.name && s.active)}
            style={{ left: `${city.x}%`, top: `${city.y}%` }}
            aria-pressed={open === city.name}
            aria-label={city.name}
            onClick={() => setOpen(open === city.name ? null : city.name)}
          >
            <MapPin size={32} weight="fill" aria-hidden="true" />
          </button>
        ))}
      </div>
      <ul className={s.cities}>
        {content.cities.map((city) => (
          <li key={city.name} className={cx(s.city, open === city.name && s.cityOpen)}>
            <h3 className={cx(p.display, s.cityName)}>{city.name}</h3>
            <p className={s.cityText}>{city.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
