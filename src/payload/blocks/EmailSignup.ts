import type { Block } from "payload";

/**
 * One-field email sign-up on lemon: NeverMissContent, rendered by src/v01/sections/events/NeverMiss.
 * The endpoint and success or error lines are code and stay in src/v01/content/events.ts.
 */
export const EmailSignup: Block = {
  slug: "emailSignup",
  interfaceName: "EmailSignupBlock",
  fields: [
    {
      name: "headline",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "One row per line." },
      fields: [{ name: "line", type: "text", required: true }],
    },
    { name: "label", type: "text", required: true },
    { name: "placeholder", type: "text", required: true },
    { name: "submit", type: "text", required: true },
  ],
};
