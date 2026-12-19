"use client";

import { Play } from "@phosphor-icons/react";
import { useRef, useState } from "react";
import type { BeyondTheGameHeroContent } from "../../content/beyondTheGame.types";
import { cx } from "../../lib/cx";
import p from "../../ui/primitives.module.css";
import s from "./HeroFilm.module.css";

type Props = { film: NonNullable<BeyondTheGameHeroContent["film"]> };

/**
 * The hero's film. The poster is a real still from the film, set with the video's own `poster` attribute so every
 * browser, iOS Safari included, shows it before play. Nothing loads or plays until the visitor taps.
 */
export function HeroFilm({ film }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function play() {
    const video = ref.current;
    if (!video) return;
    setStarted(true);
    void video.play();
  }

  return (
    <figure className={s.film}>
      <div className={s.frame}>
        <video
          ref={ref}
          className={s.video}
          poster={film.poster.src}
          preload="none"
          playsInline
          controls={started}
          aria-label={film.poster.alt}
        >
          <source src={film.src} type="video/mp4" />
        </video>
        {!started && (
          <button type="button" className={s.play} onClick={play} aria-label={film.playLabel}>
            <span className={s.disc}>
              <Play size={28} weight="fill" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      <figcaption className={cx(p.mono, s.caption)}>
        <span>{film.label}</span>
        <span className={s.length}>{film.length}</span>
      </figcaption>
    </figure>
  );
}
