import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

const COPY = {
  en: {
    title: "Atlanta Advisory Board | Beyond Code Collective",
    description:
      "Partner materials for the Beyond Centers Atlanta Local Advisory Board.",
  },
  es: {
    title: "Junta Asesora de Atlanta | Beyond Code Collective",
    description:
      "Materiales para socios de la Junta Asesora Local de Beyond Centers Atlanta.",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const c = locale === "es" ? COPY.es : COPY.en;
  return { title: c.title, description: c.description, alternates: pageAlternates(locale, "/atlanta-advisory-board") };
}

export default function AtlantaAdvisoryBoardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
