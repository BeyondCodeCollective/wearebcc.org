"use client";

import { Play, X } from "@phosphor-icons/react";
import { useEffect, useRef } from "react";
import type { BeyondTheGameHeroContent } from "../../content/beyondTheGame.types";
import { cx } from "../../lib/cx";
import p from "../../ui/primitives.module.css";
import s from "./WatchFilm.module.css";

type Props = { film: NonNullable<BeyondTheGameHeroContent["film"]> };

/**
 * The "Watch the video" button and the lightbox it opens. The film loads only when the lightbox opens, starts at
 * 0:00 with sound and controls, and stops when it closes. A native dialog gives Esc, focus trapping and the
 * backdrop for free; a tap outside the frame closes it too.
 */
export function WatchFilm({ film }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    const closed = () => {
      document.documentElement.style.overflow = "";
      const v = video.current;
      if (v) {
        v.pause();
        v.currentTime = 0;
      }
    };
    node.addEventListener("close", closed);
    return () => {
      node.removeEventListener("close", closed);
      document.documentElement.style.overflow = "";
    };
  }, []);

  function open() {
    const v = video.current;
    dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    if (v) {
      v.currentTime = 0;
      void v.play().catch(() => undefined);
    }
  }

  return (
    <>
      <button type="button" className={s.watch} onClick={open}>
        <span className={s.disc}>
          <Play size={26} weight="fill" aria-hidden="true" />
        </span>
        <span className={s.words}>
          <span className={s.label}>{film.label}</span>
          <span className={cx(p.mono, s.length)}>{film.length}</span>
        </span>
      </button>

      <dialog
        ref={dialog}
        className={s.dialog}
        aria-label={film.dialogLabel}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className={s.stage}>
          <button type="button" className={s.close} onClick={() => dialog.current?.close()} aria-label="Close the video">
            <X size={22} weight="bold" aria-hidden="true" />
          </button>
          <video
            ref={video}
            className={s.player}
            poster={film.poster.src}
            preload="none"
            playsInline
            controls
            aria-label={film.poster.alt}
          >
            <source src={film.src} type="video/mp4" />
          </video>
        </div>
      </dialog>
    </>
  );
}
