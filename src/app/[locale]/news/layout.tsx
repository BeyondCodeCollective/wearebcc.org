import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

const COPY = {
  en: {
    title: "News | Beyond Code Collective",
    description: "Updates, milestones and press from across the Beyond Code Collective community.",
  },
  es: {
    title: "Noticias | Beyond Code Collective",
    description: "Novedades, hitos y prensa de toda la comunidad de Beyond Code Collective.",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const c = locale === "es" ? COPY.es : COPY.en;
  return { title: c.title, description: c.description, alternates: pageAlternates(locale, "/news") };
}

export default function NewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
