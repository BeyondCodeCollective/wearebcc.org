import { Play } from "@phosphor-icons/react/dist/ssr";
import type { ImageRef } from "../content/types";
import { cx } from "../lib/cx";
import { Photo } from "./Photo";
import p from "./primitives.module.css";
import s from "./VideoSlot.module.css";

type Props = {
  /** The still shown now, and as the video's poster later. */
  poster: ImageRef;
  /** A video file or stream URL. Leave it out and the slot reads "coming soon". Swap it in from content when the film is ready. */
  src?: string;
  /** The line on the slot while there is no video. */
  soonLabel?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * A program page's video slot. With no `src` it is the poster with a quiet "coming soon" tag, the same frame the
 * video will fill, so nothing on the page moves when the film lands. Reuse it on any program page.
 */
export function VideoSlot({ poster, src, soonLabel = "Video coming soon", sizes, priority, className }: Props) {
  if (src) {
    return (
      <div className={cx(p.photo, s.frame, className)}>
        <video className={s.video} controls playsInline preload="metadata" poster={poster.src} aria-label={poster.alt}>
          <source src={src} />
        </video>
      </div>
    );
  }
  return (
    <div className={cx(s.slot, className)}>
      <Photo image={poster} sizes={sizes} priority={priority} className={s.photo} />
      <span className={cx(p.mono, s.tag)}>
        <Play size={14} weight="fill" aria-hidden="true" />
        {soonLabel}
      </span>
    </div>
  );
}
