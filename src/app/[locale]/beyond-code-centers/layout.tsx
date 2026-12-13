import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

const COPY = {
  en: {
    title: "Beyond Centers | Beyond Code Collective",
    description:
      "Beyond Centers are place-based community hubs for tech education, workforce development and community engagement, for learners of all ages. Atlanta is open, with Los Angeles and New York next.",
  },
  es: {
    title: "Beyond Centers | Beyond Code Collective",
    description:
      "Beyond Centers son centros comunitarios presenciales de educación tecnológica, desarrollo laboral y participación comunitaria para personas de todas las edades. Atlanta ya está abierto y Los Ángeles y Nueva York son los siguientes.",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const c = locale === "es" ? COPY.es : COPY.en;
  return { title: c.title, description: c.description, alternates: pageAlternates(locale, "/beyond-code-centers") };
}

export default function BeyondCodeCentersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
