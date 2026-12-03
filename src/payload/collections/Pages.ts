import { revalidatePath } from "next/cache";
import type { CollectionConfig } from "payload";
import { Hero } from "../blocks/Hero";
import { ImpactStats } from "../blocks/ImpactStats";

/**
 * A page is a slug and an ordered list of blocks. Block slugs match the Payload
 * slugs GFX1000's pipeline/build_web.py tags on each comp section.
 */
export const Pages: CollectionConfig = {
  slug: "pages",
  admin: { useAsTitle: "title", defaultColumns: ["title", "slug", "updatedAt"] },
  versions: { drafts: true },
  hooks: {
    // Home is prerendered, so a publish rebuilds it. Outside Next (the seed script) there is nothing to revalidate.
    afterChange: [
      ({ doc }) => {
        if (doc.slug !== "home" || doc._status !== "published") return;
        try {
          revalidatePath("/en");
        } catch {}
      },
    ],
  },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true, index: true },
    { name: "layout", type: "blocks", blocks: [Hero, ImpactStats] },
  ],
};
