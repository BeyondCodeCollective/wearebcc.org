import type { BeyondTheGameHeroContent } from "./beyondTheGame.types";

/**
 * The Beyond the Game hero film and intro. The live page is built from CMS blocks, so the hero reads these two
 * from code (see btgHeroFromCms) and the file content in beyondTheGame.ts uses the same ones. Change them here.
 */
export const btgFilm: NonNullable<BeyondTheGameHeroContent["film"]> = {
  src: "/videos/btg-story-v1.mp4",
  // Stills from the film itself. Bump the -v number in the file names when the cut or a still changes.
  poster: { src: "/images/btg/story-poster-v1.jpg", alt: "Ramón speaking to camera in the Beyond Code Collective film", position: "50% 30%" },
  dialogLabel: "Beyond Code Collective film",
  label: "Watch the video",
  length: "3:13",
  loop: { src: "/videos/btg-loop-v1.mp4", srcSmall: "/videos/btg-loop-sm-v1.mp4", poster: "/images/btg/loop-poster-v1.jpg" },
};

/** The approved intro. Athletes of all ages, active or done playing. */
export const btgLede: BeyondTheGameHeroContent["lede"] = {
  strong: "Beyond the Game",
  rest: " is a program for athletes thinking about what’s next, whether that’s their off-season or a new career pathway. It provides short-term, hands-on programming for athletes interested in tech careers.",
};
