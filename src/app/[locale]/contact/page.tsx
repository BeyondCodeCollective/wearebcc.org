import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { langOf, metaFor } from "@/v01/i18n/page";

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

  // The contact form is the one on Hire & partner. This page only forwards there, in the same language.
  redirect(`/${lang}/partners#contact`);
}
