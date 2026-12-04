import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/seo";
import { SignupPage } from "@/v01/pages/Signup";
import { BlocksPage } from "@/v01/pages/BlocksPage";
import { signupContentFor } from "@/v01/content/signupContext";
import { loadPage } from "@/v01/lib/cms";

export const metadata: Metadata = {
  title: "Sign up | Beyond Code Collective",
  // English only for now, so the canonical has no Spanish alternate.
  alternates: { canonical: `${SITE_URL}/en/sign-up` },
};

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ for?: string | string[] }>;
};

export default async function Page({ params, searchParams }: Props) {
  const { locale } = await params;
  const query = await searchParams;
  // A link can say what the sign-up is for: /en/sign-up?for=<event id or program key>.
  const key = typeof query.for === "string" ? query.for : undefined;

  // v0.1: Sign up is the CMS page with slug sign-up, in block order. It is served in Spanish
  // once its Spanish version is published. With no database, English falls back to
  // src/v01/content/signup.ts and Spanish has no version.
  const page = await loadPage("sign-up", locale === "es" ? "es" : "en");
  if (typeof page === "object") {
    // The session or program a link names (headline, context, first choice, source tag) is code
    // in signupContext.ts. It is laid over the CMS form, whose copy stays the CMS's.
    const context = key ? signupContentFor(key, Date.now()).form : undefined;
    const blocks = page.blocks.map((block) => {
      if (!context || block.type !== "signupForm") return block;
      const { headline, context: named, fields, subscribe } = context;
      return {
        ...block,
        content: {
          ...block.content,
          headline,
          context: named,
          fields: { ...block.content.fields, interest: { ...block.content.fields.interest, options: fields.interest.options } },
          subscribe,
        },
      };
    });
    return <BlocksPage content={{ ...page, blocks }} />;
  }
  if (locale !== "en") notFound();

  return <SignupPage content={signupContentFor(key, Date.now())} />;
}
