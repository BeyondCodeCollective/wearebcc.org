import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

const COPY = {
  en: {
    title: "Beyond Code Overview | Beyond Code Collective",
    description:
      "An overview of Beyond Code Collective: mission, programs and how to get involved.",
  },
  es: {
    title: "Resumen de Beyond Code | Beyond Code Collective",
    description:
      "Una visión general de Beyond Code Collective: misión, programas y cómo participar.",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const c = locale === "es" ? COPY.es : COPY.en;
  return { title: c.title, description: c.description, alternates: pageAlternates(locale, "/beyond-overview") };
}

export default function BeyondOverviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
