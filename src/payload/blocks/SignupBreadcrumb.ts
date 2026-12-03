import type { Block } from "payload";
import { linkField } from "../fields";

/** The Sign up page's breadcrumb: SignupPageContent["breadcrumb"], rendered by src/v01/sections/signup/Breadcrumb. */
export const SignupBreadcrumb: Block = {
  slug: "signupBreadcrumb",
  interfaceName: "SignupBreadcrumbBlock",
  fields: [
    { name: "ariaLabel", type: "text", required: true },
    linkField("home"),
    { name: "current", type: "text", required: true },
  ],
};
