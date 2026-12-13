import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const es = locale === "es";
  return {
  title: es ? "Encuentra tu camino | Beyond Code Collective" : "Find Your Path | Beyond Code Collective",
  description: es
    ? "Haz nuestro breve cuestionario para descubrir tu ruta de aprendizaje ideal en Beyond Code Collective. Tengas 14 o 40 años, te conectamos con los cursos adecuados."
    : "Take our quick quiz to discover your perfect learning pathway at Beyond Code Collective. Whether you're 14 or 40, we'll match you with the right courses.",
    alternates: pageAlternates(locale, "/quiz"),
  };
}

export default function QuizLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
