import type {
  BtgApplyBlock,
  BtgFaqBlock,
  BtgGlanceBlock,
  BtgHeroBlock,
  BtgPathBlock,
  BtgStagesBlock,
  BtgStoryBlock,
  BtgTeamBlock,
  Media,
} from "@/payload-types";
import type {
  BeyondTheGameApplyContent,
  BeyondTheGameGlanceContent,
  BeyondTheGameHeroContent,
  BeyondTheGamePathContent,
  BeyondTheGameStagesContent,
  BeyondTheGameStoryContent,
  BeyondTheGameTeamContent,
} from "../content/beyondTheGame.types";
import type { FaqContent } from "../sections/beyondShared/Faq";
import type { ImageRef, LinkRef } from "../content/types";

/** The Beyond the Game page's blocks as the content its v0.1 sections take. */

const opt = <T>(value: T | null | undefined): T | undefined => value ?? undefined;
const link = (value: { label: string; href: string }): LinkRef => ({ label: value.label, href: value.href });
const lines = (rows: { line: string }[]) => rows.map((row) => row.line);
const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function image(media: number | Media | null | undefined, position?: string | null): ImageRef | undefined {
  if (!media || typeof media === "number" || !media.url) return undefined;
  return { src: media.url, alt: media.alt ?? "", position: position ?? undefined };
}

import { btgFilm, btgLede } from "../content/beyondTheGameFilm";

export function btgHeroFromCms(block: BtgHeroBlock): BeyondTheGameHeroContent {
  return {
    breadcrumb: { links: block.breadcrumb.map(link), current: block.current },
    badge: block.badge,
    headline: { lines: lines(block.headline), accent: block.accent },
    // The intro and the film come from code, not the CMS fields: the approved copy and the loop are not editable blocks yet.
    lede: btgLede,
    film: btgFilm,
    primary: link(block.primary),
    secondary: link(block.secondary),
    then: { caption: block.thenCaption, image: image(block.thenImage, block.thenImagePosition) },
    next: { caption: block.nextCaption, accent: block.nextAccent, image: image(block.nextImage, block.nextImagePosition) },
  };
}

export function btgGlanceFromCms(block: BtgGlanceBlock): BeyondTheGameGlanceContent {
  return {
    label: block.label,
    items: block.items.map((item) => ({
      label: item.label,
      value: item.value,
      note: opt(item.note) || undefined,
      when: item.startsAt
        ? {
            startsAt: item.startsAt,
            timeZone: item.timeZone || "America/New_York",
            timeTbd: item.timeTbd || undefined,
            hideAfter: opt(item.hideAfter) || undefined,
          }
        : undefined,
    })),
  };
}

export function btgStagesFromCms(block: BtgStagesBlock): BeyondTheGameStagesContent {
  return {
    headline: lines(block.headline),
    intro: block.intro,
    groupLabel: block.groupLabel,
    startLabel: block.startLabel,
    cta: link(block.cta),
    stages: block.stages.map((stage) => ({
      key: slug(stage.label),
      label: stage.label,
      head: stage.head,
      body: stage.body,
      start: stage.start,
    })),
  };
}

export function btgPathFromCms(block: BtgPathBlock): BeyondTheGamePathContent {
  return {
    headline: lines(block.headline),
    intro: block.intro,
    diagramLabel: block.diagramLabel,
    steps: block.steps.map((step) => ({
      kicker: step.kicker,
      title: step.title,
      body: step.body,
      upcoming: step.upcoming || undefined,
    })),
  };
}

export function btgStoryFromCms(block: BtgStoryBlock): BeyondTheGameStoryContent {
  return {
    groupLabel: block.groupLabel,
    thenLabel: block.thenLabel,
    nowLabel: block.nowLabel,
    learners: block.learners.flatMap((learner) => {
      const photo = image(learner.image, learner.imagePosition);
      if (!photo) return [];
      return [
        {
          key: slug(learner.label),
          label: learner.label,
          then: learner.then,
          now: learner.now,
          image: photo,
          quote: opt(learner.quote) || undefined,
          name: learner.name,
          text: learner.text,
          link: link(learner.link),
        },
      ];
    }),
  };
}

export function btgTeamFromCms(block: BtgTeamBlock): BeyondTheGameTeamContent {
  return {
    headline: lines(block.headline),
    intro: block.intro,
    // A person with no photo still shows, with their initials.
    people: block.people.map((person) => ({
      name: person.name,
      role: person.role,
      bio: person.bio,
      image: image(person.image, person.imagePosition),
    })),
  };
}

export function btgFaqFromCms(block: BtgFaqBlock): FaqContent {
  return {
    headline: block.headline,
    items: block.items.map((item) => ({
      question: item.question,
      answer: opt(item.answer) || undefined,
      open: item.open || undefined,
    })),
  };
}

export function btgApplyFromCms(block: BtgApplyBlock): BeyondTheGameApplyContent {
  const { aside, sponsor } = block;
  return {
    headline: lines(block.headline),
    body: block.body,
    aside: {
      title: aside.title,
      meta: aside.meta,
      cta: { ...link(aside.cta), ...(aside.ctaExternal ? { external: true } : {}) },
    },
    sponsor: { strong: sponsor.strong, rest: sponsor.rest, link: link(sponsor.link) },
  };
}
