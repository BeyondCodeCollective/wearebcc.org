import type { Block } from "payload";

/** The Sign up page's "Then what?" steps: SignupPageContent["next"], rendered by src/v01/sections/signup/NextSteps. */
export const SignupSteps: Block = {
  slug: "signupSteps",
  interfaceName: "SignupStepsBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    {
      name: "steps",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "title", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
      ],
    },
  ],
};
