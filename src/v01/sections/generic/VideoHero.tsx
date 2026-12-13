"use client";

import { ArrowRight } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import type { ImageRef, LinkRef, Surface } from "../../content/types";
import { cx } from "../../lib/cx";
import { Photo } from "../../ui/Photo";
import p from "../../ui/primitives.module.css";
import { Section } from "../../ui/Section";
import s from "./VideoHero.module.css";

export type VideoHeroContent = {
  headline: string;
  body: string;
  cta: LinkRef;
  videoUrl: string;
  poster?: ImageRef;
  surface: Surface;
};

type Connection = { saveData?: boolean };

/** True when the visitor asked for less motion or Data Saver: then only the poster shows and no video file is fetched. */
function useStill(): boolean {
  // Start still, so the server render and a visitor who opted out never fetch the video.
  const [still, setStill] = useState(true);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const saveData = Boolean((navigator as Navigator & { connection?: Connection }).connection?.saveData);
      setStill(reduce.matches || saveData);
    };
    update();
    reduce.addEventListener("change", update);
    return () => reduce.removeEventListener("change", update);
  }, []);
  return still;
}

/** Page opener: a muted looping video behind the one h1, one ask and a button. The poster stands in whenever motion is off. */
export function VideoHero({ content, id }: { content: VideoHeroContent; id?: string }) {
  const still = useStill();
  return (
    <Section id={id} surface={content.surface} pad="none" className={s.section}>
      <div className={s.stage} aria-hidden="true">
        {content.poster && <Photo image={{ ...content.poster, alt: "" }} sizes="100vw" priority className={s.media} />}
        {!still && (
          <video className={cx(s.media, s.video)} src={content.videoUrl} poster={content.poster?.src} autoPlay muted loop playsInline preload="metadata" tabIndex={-1} />
        )}
        <span className={s.wash} />
      </div>
      <div className={s.copy}>
        <h1 className={cx(p.display, s.headline)}>{content.headline}</h1>
        <p className={s.body}>{content.body}</p>
        <a href={content.cta.href} className={cx(p.button, p.xl, p.cream)}>
          {content.cta.label}
          <ArrowRight size={18} weight="bold" aria-hidden="true" />
        </a>
      </div>
    </Section>
  );
}
