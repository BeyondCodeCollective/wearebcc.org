"use client";

import { useEffect, useState } from "react";
import type { BeyondTheGameHeroContent } from "../../content/beyondTheGame.types";
import s from "./HeroBackdrop.module.css";

type Props = { loop: NonNullable<BeyondTheGameHeroContent["film"]>["loop"] };

/**
 * A muted loop of game footage behind the cobalt hero, tinted so the brand blue stays the color of the section.
 * The still is always there as the base layer. The video is only mounted when the visitor has not asked for
 * reduced motion, and fades in once it is really playing, so nobody sees a black box while it loads.
 * Phones get the smaller file.
 */
export function HeroBackdrop({ loop }: Props) {
  const [motion, setMotion] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMotion(!query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return (
    <div className={s.backdrop} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- a decorative backdrop, tinted by CSS */}
      <img className={s.still} src={loop.poster} alt="" decoding="async" />
      {motion && (
        <video
          className={s.video}
          data-playing={playing}
          poster={loop.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
        >
          <source src={loop.srcSmall} type="video/mp4" media="(max-width: 700px)" />
          <source src={loop.src} type="video/mp4" />
        </video>
      )}
      <div className={s.scrim} />
    </div>
  );
}
