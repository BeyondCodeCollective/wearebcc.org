import type { Metadata } from "next";
import { SimplePage } from "@/v01/pages/Simple";
import { contact } from "@/v01/content/contact";
import { contactSignup } from "@/v01/content/signupContext";
import { cmsPage, forLang, langOf, metaFor } from "@/v01/i18n/page";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return metaFor(
    langOf(locale),
    "/contact",
    "Contact | Beyond Code Collective",
    "Call or write to Beyond Code Collective: learners, partners, donors, press and volunteers.",
  );
}

export default async function Page({ params }: Props) {
  const lang = langOf((await params).locale);

  // The CMS page with slug contact, with the sign-up sentence added as its contact form (see
  // withProgramWaitlist). With no database it is src/v01/content/contact.ts.
  return (await cmsPage("contact", lang)) ?? <SimplePage content={forLang({ ...contact, form: contactSignup() }, lang, "/contact")} />;
}
