import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { BlocksPage } from "@/v01/pages/BlocksPage";
import { loadPage } from "@/v01/lib/cms";
import { bgcMeta } from "@/lib/bgc-seo";

type Props = { params: Promise<{ slug?: string[] }> };

/** The live wearebgc.org sends these two to its home page, so they have no page here either. */
const HOME_REDIRECTS = new Set(["ai-hive", "culture-coded"]);

/**
 * Any published page of the bgc site by slug: / is its home, /about-us is the page with slug
 * about-us. English only. The middleware rewrites every wearebgc.org request here; the bcc host
 * never reaches this route.
 */
async function load(params: Props["params"]) {
  const { slug } = await params;
  const path = (slug ?? []).join("/") || "home";
  // Home is served at "/"; the slug itself is not a second address for it.
  if (slug?.join("/") === "home") return undefined;
  if (HOME_REDIRECTS.has(path)) permanentRedirect("/");
  const page = await loadPage(path, "en", "bgc");
  return typeof page === "object" ? page : undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await load(params);
  if (!page) return {};
  const { slug } = await params;
  const title = page.title === "Black Girls Code" ? page.title : `${page.title} | Black Girls Code`;
  return { title, description: page.description, ...bgcMeta(slug?.length ? `/${slug.join("/")}` : "", title, page.description) };
}

export default async function BgcPage({ params }: Props) {
  const page = await load(params);
  if (!page) notFound();
  return <BlocksPage content={page} />;
}
