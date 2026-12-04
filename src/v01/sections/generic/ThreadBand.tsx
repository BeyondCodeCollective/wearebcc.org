import s from "./ThreadBand.module.css";

export type ThreadBandContent = { colors: string[] };

/** A thin band of repeating colour stripes between sections. Decorative. */
export function ThreadBand({ content }: { content: ThreadBandContent }) {
  const width = 24;
  const stops = content.colors.map((color, i) => `${color} ${i * width}px ${(i + 1) * width}px`).join(", ");
  return <div aria-hidden="true" className={s.band} style={{ background: `repeating-linear-gradient(90deg, ${stops})` }} />;
}
