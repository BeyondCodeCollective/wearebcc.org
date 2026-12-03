import type { Block } from "payload";
import { imageFields, inputField, optionsField } from "../fields";

/**
 * The fill-in-the-sentence sign-up: SignupSentenceContent, rendered by src/v01/sections/SignupSentence.
 * "Hi, I'm ___ and I want to ___ in ___. Write to me in ___ at ___." The endpoint and
 * success or error lines are code and stay in src/v01/content/home.ts.
 */
export const SignupSentence: Block = {
  slug: "signupSentence",
  // Shorter tables: the localized option lists otherwise run past Postgres's 63-character limit.
  dbName: "signup",
  interfaceName: "SignupSentenceBlock",
  fields: [
    { name: "ariaLabel", type: "text", required: true },
    {
      name: "sentence",
      type: "group",
      fields: [
        { name: "intro", type: "text", required: true },
        inputField("name"),
        { name: "want", type: "text", required: true },
        optionsField("interest"),
        { name: "place", type: "text", required: true },
        inputField("city"),
        { name: "cityEnd", type: "text", required: true },
        { name: "write", type: "text", required: true },
        optionsField("language"),
        { name: "at", type: "text", required: true },
        inputField("email"),
        { name: "end", type: "text", required: true },
      ],
    },
    { name: "submit", type: "text", required: true },
    { name: "note", type: "textarea", required: true },
    ...imageFields("sticker"),
  ],
};
