"use client";

import { MagnifyingGlass } from "@phosphor-icons/react";
import { useMemo, useState } from "react";
import type { ImageRef, LinkRef } from "../../content/types";
import { cx } from "../../lib/cx";
import { FilterSelect } from "../../ui/FilterSelect";
import { Photo } from "../../ui/Photo";
import p from "../../ui/primitives.module.css";
import { Section } from "../../ui/Section";
import s from "./ProgramFinder.module.css";

export type ProgramFinderContent = {
  headline: string;
  lede?: string;
  locationLabel: string;
  allCitiesLabel: string;
  ageLabel: string;
  allAgesLabel: string;
  resultsLabel: string;
  clearLabel: string;
  empty: { title: string; body: string; cta?: LinkRef };
  ageGroups: { key: string; label: string }[];
  programs: { title: string; description: string; city?: string; ageGroup?: string; cta: LinkRef; image?: ImageRef }[];
};

/**
 * Filters this site's programs by city and age group. A program with no city is offered
 * everywhere, so it stays in the list whichever city is picked.
 */
export function ProgramFinder({ content, id }: { content: ProgramFinderContent; id?: string }) {
  const [city, setCity] = useState("");
  const [age, setAge] = useState("");
  const cities = useMemo(() => [...new Set(content.programs.flatMap((program) => (program.city ? [program.city] : [])))].sort(), [content.programs]);
  const shown = content.programs.filter((program) => (!city || !program.city || program.city === city) && (!age || program.ageGroup === age));
  const filtered = Boolean(city || age);
  const clear = () => {
    setCity("");
    setAge("");
  };

  return (
    <Section id={id} pad="lg" rule="top">
      <h2 className={cx(p.display, s.headline)}>{content.headline}</h2>
      {content.lede && <p className={s.lede}>{content.lede}</p>}
      <div className={s.filters}>
        <FilterSelect
          label={content.locationLabel}
          value={city}
          onChange={setCity}
          options={[{ id: "", label: content.allCitiesLabel }, ...cities.map((name) => ({ id: name, label: name }))]}
        />
        <FilterSelect
          label={content.ageLabel}
          value={age}
          onChange={setAge}
          options={[{ id: "", label: content.allAgesLabel }, ...content.ageGroups.map((group) => ({ id: group.key, label: group.label }))]}
        />
      </div>
      <p className={cx(p.mono, s.count)} role="status" aria-live="polite">
        {content.resultsLabel}: {shown.length}
        {filtered && (
          <button type="button" className={s.clear} onClick={clear}>
            {content.clearLabel}
          </button>
        )}
      </p>

      {shown.length ? (
        <ul className={s.list}>
          {shown.map((program) => (
            <li key={program.title} className={s.row}>
              {program.image && <Photo image={program.image} sizes="(min-width: 700px) 240px, 100vw" className={s.photo} />}
              <div className={s.body}>
                <h3 className={cx(p.display, s.title)}>{program.title}</h3>
                <p className={s.text}>{program.description}</p>
                <p className={cx(p.mono, s.meta)}>
                  {[program.city, content.ageGroups.find((group) => group.key === program.ageGroup)?.label].filter(Boolean).join(" / ")}
                </p>
              </div>
              <a href={program.cta.href} className={cx(p.button, p.ink, p.md, s.cta)} {...(program.cta.external ? { target: "_blank", rel: "noopener" } : {})}>
                {program.cta.label}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className={s.empty}>
          <MagnifyingGlass size={40} weight="bold" aria-hidden="true" />
          <h3 className={cx(p.display, s.emptyTitle)}>{content.empty.title}</h3>
          <p className={s.text}>{content.empty.body}</p>
          <div className={s.emptyActions}>
            {filtered && (
              <button type="button" className={cx(p.button, p.ink, p.md)} onClick={clear}>
                {content.clearLabel}
              </button>
            )}
            {content.empty.cta && (
              <a href={content.empty.cta.href} className={cx(p.button, p.ghost, p.md)}>
                {content.empty.cta.label}
              </a>
            )}
          </div>
        </div>
      )}
    </Section>
  );
}
