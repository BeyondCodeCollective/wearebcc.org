import type { Metadata } from "next";
import { SignupPage } from "@/v01/pages/Signup";
import { BlocksPage } from "@/v01/pages/BlocksPage";
import { signupContentFor } from "@/v01/content/signupContext";
import { loadPage } from "@/v01/lib/cms";
import { forLang, langOf, metaFor } from "@/v01/i18n/page";
import { withLanguages } from "@/v01/i18n/localize";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ for?: string | string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return metaFor(langOf(locale), "/sign-up", "Sign up | Beyond Code Collective");
}

export default async function Page({ params, searchParams }: Props) {
  const lang = langOf((await params).locale);
  const query = await searchParams;
  // A link can say what the sign-up is for: /en/sign-up?for=<event id or program key>.
  const key = typeof query.for === "string" ? query.for : undefined;

  // v0.1: Sign up is the CMS page with slug sign-up, in block order. Spanish is those blocks
  // translated. With no database it is src/v01/content/signup.ts.
  let page = await loadPage("sign-up", lang);
  let translate = false;
  if (typeof page !== "object" && lang === "es") {
    page = await loadPage("sign-up", "en");
    translate = true;
  }
  if (typeof page === "object") {
    // The session or program a link names (headline, context, first choice, waitlist, source tag) is code
    // in signupContext.ts. It is laid over the CMS form, whose copy stays the CMS's.
    const context = key ? signupContentFor(key, Date.now()).form : undefined;
    const blocks = page.blocks.map((block) => {
      if (!context || block.type !== "signupForm") return block;
      const { headline, context: named, waitlist, fields, subscribe } = context;
      return {
        ...block,
        content: {
          ...block.content,
          headline,
          context: named,
          waitlist,
          fields: { ...block.content.fields, interest: { ...block.content.fields.interest, options: fields.interest.options } },
          subscribe,
        },
      };
    });
    const shaped = { ...page, blocks };
    return <BlocksPage content={translate ? forLang(shaped, "es", "/sign-up") : withLanguages(shaped, lang, "/sign-up")} />;
  }

  return <SignupPage content={forLang(signupContentFor(key, Date.now()), lang, "/sign-up")} />;
}
