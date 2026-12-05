import type { Metadata } from "next";

const OG_IMAGE = "https://www.wearebcc.org/field-ready/hero-poster.jpg";

const COPY = {
  en: {
    title: "Field Ready | Beyond Code Collective",
    description:
      "Field Ready is a free eight-week program that trains anyone, in any function, to think clearly with AI, listen for the real problem, build something that helps, and prove it works. Join the waitlist.",
  },
  es: {
    title: "Field Ready | Beyond Code Collective",
    description:
      "Field Ready es un programa gratuito de ocho semanas que enseña a cualquier persona, en cualquier función, a pensar con claridad con IA, escuchar el problema real, construir algo que ayude y demostrar que funciona. Súmate a la lista de espera.",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const lang = locale === "es" ? "es" : "en";
  const c = COPY[lang];
  const url = `https://www.wearebcc.org/${lang}/field-ready`;
  return {
    title: c.title,
    description: c.description,
    alternates: {
      canonical: url,
      languages: {
        en: "https://www.wearebcc.org/en/field-ready",
        es: "https://www.wearebcc.org/es/field-ready",
      },
    },
    openGraph: {
      title: c.title,
      description: c.description,
      url,
      type: "website",
      images: [{ url: OG_IMAGE, alt: "Field Ready" }],
    },
  };
}

export default function FieldReadyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
