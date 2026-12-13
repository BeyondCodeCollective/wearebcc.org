import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const es = locale === "es";
  return {
    title: es ? "Acceso para socios | Beyond Code Collective" : "Partner Access | Beyond Code Collective",
    description: es
      ? "Vista previa solo para socios de los programas de Beyond Code Collective."
      : "Partner-only preview of Beyond Code Collective programs.",
    robots: { index: false, follow: false },
  };
}

export default function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
