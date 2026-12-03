import type { Block } from "payload";
import { imageFields, inputField, optionsField } from "../fields";

/**
 * The Sign up page's sentence form under a headline: SignupContent, rendered by src/v01/sections/Signup.
 * The endpoint, success and error lines, and the ?for= context are code and stay in
 * src/v01/content/signup.ts and signupContext.ts.
 */
export const SignupForm: Block = {
  slug: "signupForm",
  // Shorter tables: the localized option lists otherwise run past Postgres's 63-character limit.
  dbName: "signup_form",
  interfaceName: "SignupFormBlock",
  fields: [
    { name: "ariaLabel", type: "text", required: true },
    { name: "headline", type: "text", required: true },
    { name: "lede", type: "textarea", required: true },
    {
      name: "words",
      type: "group",
      fields: [
        { name: "intro", type: "text", required: true },
        { name: "want", type: "text", required: true },
        { name: "place", type: "text", required: true },
        { name: "cityEnd", type: "text", required: true },
        { name: "write", type: "text", required: true },
        { name: "at", type: "text", required: true },
        { name: "end", type: "text", required: true },
      ],
    },
    {
      name: "fields",
      type: "group",
      fields: [inputField("name"), inputField("email"), optionsField("interest"), inputField("city"), optionsField("language")],
    },
    { name: "submit", type: "text", required: true },
    { name: "note", type: "textarea", required: true },
    ...imageFields("sticker"),
  ],
};
