import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";
import { PartnerPage } from "@/v01/pages/Partner";
import { partner } from "@/v01/content/partner";
import { cmsPage, forLang, langOf } from "@/v01/i18n/page";
import { translate } from "@/v01/i18n/localize";

type Props = { params: Promise<{ locale: string }> };

/**
 * The layout beside this file describes the old page: a partner-only preview, kept out of
 * search. This route is now the public Hire and partner page in both languages, so it gets
 * its own title and is indexable.
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = langOf((await params).locale);
  const title = "Hire and partner | Beyond Code Collective";
  const description =
    "Beyond Code Collective provides human-powered resources for a tech-driven world. Building intergenerational opportunity in the technologies of today and tomorrow.";
  return {
    title: lang === "es" ? translate(title) : title,
    description: lang === "es" ? translate(description) : description,
    robots: { index: true, follow: true },
    alternates: {
      canonical: `${SITE_URL}/${lang}/partners`,
      languages: { en: `${SITE_URL}/en/partners`, es: `${SITE_URL}/es/partners` },
    },
  };
}

export default async function Page({ params }: Props) {
  const lang = langOf((await params).locale);

  // v0.1: the CMS page with slug partners, in block order; Spanish is those blocks translated.
  // With no database it is src/v01/content/partner.ts.
  return (await cmsPage("partners", lang)) ?? <PartnerPage content={forLang(partner, lang, "/partners")} />;
}
