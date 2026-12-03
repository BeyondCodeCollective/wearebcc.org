import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Audience } from "@/components/audience";
import { Stats } from "@/components/stats";
import { Initiatives } from "@/components/initiatives";
import { Testimonials } from "@/components/testimonials";

import { Resources } from "@/components/resources";
import { News } from "@/components/news";
import { getMessages } from "next-intl/server";
import { CTABridge } from "@/components/cta-bridge";
import { HireTalent } from "@/components/hire-talent";
import { GetInvolved } from "@/components/get-involved";
import { Footer } from "@/components/footer";
import { QuizProvider } from "@/components/quiz-modal";
import { NewsletterProvider } from "@/components/newsletter-modal";
import { PartnershipsProvider } from "@/components/partnerships-modal";
import { Home as HomeV01 } from "@/v01/pages/Home";
import { home as homeV01 } from "@/v01/content/home";
import { BlocksPage } from "@/v01/pages/BlocksPage";
import { loadPage, newsPosts } from "@/v01/lib/cms";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: pageAlternates(locale, "") };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // v0.1: Home is the CMS page with slug home, in block order. With no database,
  // English falls back to src/v01/content/home.ts. Spanish keeps the current Home
  // below, unchanged, until the CMS page has Spanish copy.
  const page = await loadPage("home", locale === "es" ? "es" : "en");
  if (typeof page === "object") return <BlocksPage content={page} />;
  if (locale === "en") return <HomeV01 content={homeV01} />;

  const messages = (await getMessages({ locale })) as { news?: { items?: unknown } };
  const posts = await newsPosts("es", messages.news?.items);

  return (
    <QuizProvider>
      <NewsletterProvider>
      <PartnershipsProvider>
        <Nav />
        <main>
          <Hero />
          <About />
          <Stats />
          <Testimonials />
          <Audience />
          <Initiatives />
          <Resources />
          <News posts={posts} />
          <CTABridge />
          <HireTalent />
          <GetInvolved />
        </main>
        <Footer />
      </PartnershipsProvider>
      </NewsletterProvider>
    </QuizProvider>
  );
}