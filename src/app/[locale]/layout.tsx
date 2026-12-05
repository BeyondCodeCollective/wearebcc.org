import type { Metadata } from "next";
import { Space_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { CONTACT, ORG_ADDRESS } from "@/lib/constants";
import { ContactProvider } from "@/components/contact-modal";
import "../globals.css";
import { AnalyticsListener } from "@/components/analytics-listener";
import { AnnouncementBanner } from "@/components/announcement-banner";
import { LivePreviewListener } from "@/components/live-preview-listener";

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === "es";

  return {
    verification: {
      google: "_IH1JCySoi50kYTQvWLwwXaiCCt9BWRcLd4i2IGVKpM",
    },
    title: isEs
      ? "Beyond Code Collective — El Futuro De La Tecnología Comienza Aquí"
      : "Beyond Code Collective — The Future Of Tech Starts Here",
    description: isEs
      ? "Beyond Code Collective ofrece recursos impulsados por personas para un mundo impulsado por la tecnología. Construyendo oportunidad intergeneracional en las tecnologías de hoy y mañana."
      : "Beyond Code Collective provides human-powered resources for a tech-driven world. Building intergenerational opportunity in the technologies of today and tomorrow.",
    keywords: isEs
      ? [
          "Beyond Code Collective",
          "BCC",
          "educación tecnológica",
          "desarrollo laboral",
          "alfabetización en IA",
          "oportunidad intergeneracional",
        ]
      : [
          "Beyond Code Collective",
          "BCC",
          "tech education",
          "workforce development",
          "AI literacy",
          "intergenerational opportunity",
        ],
    openGraph: {
      title: isEs
        ? "Beyond Code Collective — El Futuro De La Tecnología Comienza Aquí"
        : "Beyond Code Collective — The Future Of Tech Starts Here",
      description: isEs
        ? "Beyond Code Collective ofrece recursos impulsados por personas para un mundo impulsado por la tecnología."
        : "Beyond Code Collective provides human-powered resources for a tech-driven world.",
      url: "https://www.wearebcc.org",
      siteName: "Beyond Code Collective",
      type: "website",
      images: [
        {
          url: "https://www.wearebcc.org/images/community-og-v2.jpg",
          width: 1456,
          height: 816,
          alt: "A Beyond Code Collective workshop in session at ATDC",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: isEs
        ? "Beyond Code Collective — El Futuro De La Tecnología Comienza Aquí"
        : "Beyond Code Collective — The Future Of Tech Starts Here",
      description: isEs
        ? "Beyond Code Collective ofrece recursos impulsados por personas para un mundo impulsado por la tecnología."
        : "Beyond Code Collective provides human-powered resources for a tech-driven world.",
      images: ["https://www.wearebcc.org/images/community-og-v2.jpg"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  // Root-level paths that are not locales (/ads.txt, /apple-touch-icon.png, /humans.txt ...) are
  // routed here by Next because the middleware skips anything with a dot. Without this check they
  // returned a 500 instead of a 404, which crawlers and site reviews read as a broken site.
  if (!hasLocale(routing.locales, locale)) notFound();
  const messages = await getMessages();
  // Only the editor's preview (draft mode) listens for saves from the admin.
  const previewing = (await draftMode()).isEnabled;

  // next-intl serializes every message into the client payload, so a draft
  // post would ship its full text to the browser on any page that loads the
  // provider. Strip drafts here: the server still reads the unfiltered
  // messages (the article route uses them to answer with a 404).
  const news = messages.news as { items?: { draft?: boolean }[] } | undefined;
  const clientMessages = Array.isArray(news?.items)
    ? {
        ...messages,
        news: { ...news, items: news.items.filter((i) => !i?.draft) },
      }
    : messages;

  // Organization schema: ties "BCC" the acronym to the full name, the logo,
  // the social profiles and the founder in Google's knowledge graph.
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": ["Organization", "NGO"],
    name: "Beyond Code Collective",
    alternateName: "BCC",
    url: "https://www.wearebcc.org",
    logo: "https://www.wearebcc.org/images/bcc-logo-stacked-black.png",
    // Identity details Google can match against the nonprofit registration.
    taxID: "39-4554736",
    nonprofitStatus: "Nonprofit501c3",
    telephone: ORG_ADDRESS.phoneE164,
    email: CONTACT.info,
    address: {
      "@type": "PostalAddress",
      streetAddress: ORG_ADDRESS.street,
      addressLocality: "Oakland",
      addressRegion: "CA",
      postalCode: "94612",
      addressCountry: "US",
    },
    sameAs: [
      "https://www.instagram.com/beyondcodecollective",
      "https://www.linkedin.com/company/beyond-code-collective",
    ],
    founder: {
      "@type": "Person",
      name: "Cristina Mancini",
      jobTitle: "Founder & CEO",
      url: "https://www.wearebcc.org/en/team",
    },
  };

  return (
    <html lang={locale} className={spaceMono.variable}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-NKQG6SRG');`,
          }}
        />
      </head>
      <body>
        {previewing && <LivePreviewListener />}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NKQG6SRG"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <NextIntlClientProvider locale={locale} messages={clientMessages}>
          <AnnouncementBanner />
          <ContactProvider>{children}</ContactProvider>
          <Analytics />
          <AnalyticsListener />
          <SpeedInsights />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
