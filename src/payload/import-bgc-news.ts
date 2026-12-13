/**
 * Local only: imports the public news posts of the live wearebgc.org into News as site = bgc (#245).
 * Each post is read once from its public page (the sitemap lists them) and kept in a cache folder,
 * so a re-run does not fetch again. Slug, date, title, body, author and hero image are kept as on
 * the live page, so URLs survive.
 *
 * Dry run (the default) prints what each post maps to and what is skipped, and touches nothing.
 *   npx payload run src/payload/import-bgc-news.ts
 * A real run writes to a localhost database only, and is safe to re-run (it updates by slug):
 *   DATABASE_URI=postgres://localhost:5432/<db> npx payload run src/payload/import-bgc-news.ts -- --run
 * Hero images go to Media as bgc files: Vercel Blob when PAYLOAD_READ_WRITE_TOKEN is set, local disk otherwise.
 * The production upload is a separate admin step (BGC 14).
 *
 * What the live pages do not carry, and so what this makes up:
 *  - a category: "Press" when the page ends with a "Source: ..." line, "News" otherwise;
 *  - a photo caption or alt other than the page's own alt text.
 * What it skips, and lists: photos inside the story, embedded PDFs and videos, and the page's chrome.
 * Posts that end with "Source: <outlet>" are articles written by someone else. They go in as DRAFTS
 * until a person confirms BGC may republish them (listed in BGC 14); everything else is published.
 */
import { mkdirSync, existsSync, readFileSync, writeFileSync } from "fs";
import os from "os";
import path from "path";
import { newsInline } from "../lib/news";

const SITE_URL = "https://www.wearebgc.org";
const dryRun = !process.argv.includes("--run");
const CACHE = path.join(os.tmpdir(), "bgc-news-import-cache");
mkdirSync(CACHE, { recursive: true });

if (!dryRun) {
  const dbUrl = process.env.DATABASE_URI || process.env.PAYLOAD_DATABASE_URL || "";
  if (!/^postgres(ql)?:\/\/([^@]*@)?(localhost|127\.0\.0\.1)[:/]/.test(dbUrl)) {
    console.error("import-bgc-news only writes to a localhost database.");
    process.exit(1);
  }
}

/** One public URL, fetched once: a second run reads the cache. */
async function readOnce(url: string, binary = false): Promise<Buffer | undefined> {
  const file = path.join(CACHE, url.replace(/[^a-zA-Z0-9.-]+/g, "_").slice(-180));
  if (existsSync(file)) return readFileSync(file);
  const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 (news import, one read)" } });
  if (!res.ok) return undefined;
  const bytes = Buffer.from(await res.arrayBuffer());
  if (!binary && /NEXT_NOT_FOUND/.test(bytes.toString("utf8"))) return undefined;
  writeFileSync(file, bytes);
  return bytes;
}

const entities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (value: string) =>
  value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(Number(num)))
    .replace(/&([a-z]+);/gi, (all, name) => entities[name.toLowerCase()] ?? all);

/** Inline HTML to text with [label](url) links; a <br> is a line break. */
function inlineText(html: string): string {
  const withLinks = html
    .replace(/<!--.*?-->/g, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, label) => {
      const text = decode(label.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
      const url = decode(href);
      return text && /^(https?:\/\/|\/)/.test(url) ? `[${text.replace(/[\[\]]/g, "")}](${url})` : text;
    })
    .replace(/<[^>]+>/g, "");
  return decode(withLinks)
    .replace(/[‍​]/g, "")
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    .filter(Boolean)
    .join("\n");
}

type Parsed = {
  slug: string;
  title: string;
  date: string;
  author: string;
  image?: { url: string; alt: string };
  excerpt: string;
  body: string;
  source?: string;
  skipped: string[];
};

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
/** "Oct 27, 2026" as 2026-10-27. */
function isoDate(label: string): string {
  const m = label.match(/([A-Za-z]{3})[a-z]*\.? (\d{1,2}), (\d{4})/);
  if (!m) throw new Error(`no date in "${label}"`);
  return `${m[3]}-${String(MONTHS.indexOf(m[1].toLowerCase()) + 1).padStart(2, "0")}-${m[2].padStart(2, "0")}`;
}

const ORG_AUTHORS = /^(black girls code( staff)?|bgc( staff)?)$/i;

function parse(slug: string, html: string): Parsed {
  const skipped: string[] = [];
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  if (!h1) throw new Error("no title");
  const title = inlineText(h1[1]).replace(/\n/g, " ");

  // Two templates: the standard post, and the newer "cp-" one that puts the date and author on one line.
  let date: string;
  let author = "";
  let heroHtml: string;
  let bodyHtml: string;
  if (html.includes("post-detail__content")) {
    const head = html.match(/<h1[\s\S]*?<\/h1>\s*<p[^>]*>([\s\S]*?)<\/p>\s*<p[^>]*>([\s\S]*?)<\/p>/);
    date = isoDate(inlineText(head?.[1] ?? ""));
    author = inlineText(head?.[2] ?? "");
    heroHtml = html.slice(html.indexOf("<h1"), html.indexOf("post-detail__lead"));
    const lead = html.match(/post-detail__lead[^>]*>([\s\S]*?)<\/div><div class="post-detail__content[^>]*>/)?.[1] ?? "";
    const content = html.match(/post-detail__content[^>]*>([\s\S]*?)<\/div><\/div><\/section>/)?.[1] ?? "";
    bodyHtml = lead + content;
  } else if (html.includes("cp-content")) {
    const meta = html.match(/class="cp-hero__meta[^"]*"[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? html.match(/(\w{3} \d{2}, \d{4}(?:<!-- -->)? · [^<]*)<\/p>/)?.[1] ?? "";
    const parts = inlineText(meta).split("·");
    date = isoDate(parts[0]);
    author = (parts[1] ?? "").trim();
    heroHtml = html.slice(html.indexOf("<h1"), html.indexOf("cp-body"));
    const lead = html.match(/class="cp-lead"[^>]*>([\s\S]*?)<\/div><div class="cp-content/)?.[1] ?? "";
    const content = html.match(/class="cp-content"[^>]*>([\s\S]*?)<\/div><\/div><\/(?:section|main|div)/)?.[1] ?? "";
    bodyHtml = lead + content;
  } else {
    throw new Error("unknown page template");
  }
  if (ORG_AUTHORS.test(author)) author = "";

  const hero = heroHtml.match(/<img[^>]*src="(https:\/\/cdn\.sanity\.io\/[^"?]+)[^"]*"[^>]*>/);
  const heroAlt = hero ? decode(hero[0].match(/alt="([^"]*)"/)?.[1] ?? "") : "";
  const image = hero ? { url: hero[1], alt: heroAlt || title } : undefined;
  if (!image) skipped.push("no hero image");

  const inner = (bodyHtml.match(/<img\b/g) ?? []).length;
  if (inner) skipped.push(`${inner} photo${inner === 1 ? "" : "s"} inside the story`);
  const frames = (bodyHtml.match(/<iframe\b[^>]*src="([^"]*)"/g) ?? []).map((tag) => tag.match(/src="([^"]*)"/)![1]);
  if (frames.length) skipped.push(`embed: ${frames.join(", ")}`);

  // Blocks in order: headings and quotes as their own paragraph, list items as paragraphs.
  const blocks = [...bodyHtml.matchAll(/<(p|h[1-6]|blockquote|li)\b[^>]*>([\s\S]*?)<\/\1>/gi)]
    .map((m) => ({ tag: m[1].toLowerCase(), text: inlineText(m[2]) }))
    .filter((b) => b.text);
  if (blocks.some((b) => /^h\d$/.test(b.tag))) skipped.push("headings kept as plain paragraphs (the news body has no heading style)");
  const paragraphs = blocks.map((b) => b.text);

  // A trailing "Source: outlet" line marks an article written by someone else.
  const last = paragraphs[paragraphs.length - 1] ?? "";
  const source = last.match(/^source:\s*(.+)$/i)?.[1].trim();
  if (source && /^https?:\/\/\S+$/.test(source)) {
    paragraphs[paragraphs.length - 1] = `Source: [${new URL(source).hostname.replace(/^www\./, "")}](${source})`;
  }

  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  const excerpt = (description || paragraphs.find((p) => !/^source:/i.test(p)) || title).replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
  const body = paragraphs.join("\n\n");
  // The body must survive the news pages' own parser.
  for (const paragraph of paragraphs) newsInline(paragraph);

  const outlet = source?.replace(/\[([^\]]*)\]\(([^)]*)\)/g, (_, label, url) => (/^https?:/.test(label) ? new URL(url).hostname.replace(/^www\./, "") : label));
  return { slug, title, date, author, image, excerpt: excerpt.length > 320 ? `${excerpt.slice(0, 317).trimEnd()}...` : excerpt, body, source: outlet, skipped };
}

// 1. The slugs, from the public sitemap. A URL listed twice is read once.
const sitemap = (await readOnce(`${SITE_URL}/sitemap.xml`))?.toString("utf8");
if (!sitemap) throw new Error("could not read the sitemap");
const slugs = [...new Set([...sitemap.matchAll(/<loc>[^<]*\/news\/([^/<]+)<\/loc>/g)].map((m) => m[1]))].filter((slug) => slug !== "archive");
console.log(`${dryRun ? "DRY RUN" : "RUN"}: ${slugs.length} unique news slugs in the sitemap (the /news and /news/archive lists are not posts).`);

// 2. Read and map every post.
const posts: Parsed[] = [];
const missing: string[] = [];
for (const slug of slugs) {
  const html = (await readOnce(`${SITE_URL}/news/${slug}`))?.toString("utf8");
  if (!html) {
    missing.push(slug);
    continue;
  }
  try {
    posts.push(parse(slug, html));
  } catch (error) {
    missing.push(`${slug} (${(error as Error).message})`);
  }
}

const category = (post: Parsed) => (post.source ? "Press" : "News");
const live = (post: Parsed) => !post.source;
for (const post of posts) {
  console.log(
    `\n${post.slug}\n  title:    ${post.title}\n  date:     ${post.date}\n  category: ${category(post)} (made up: the live page has none)\n  author:   ${post.author || "(the organization)"}\n  image:    ${post.image?.url ?? "(none)"}\n  status:   ${live(post) ? "published" : `DRAFT: written by "${post.source}", confirm republishing rights first`}\n  excerpt:  ${post.excerpt.slice(0, 90)}\n  body:     ${post.body.split("\n\n").length} paragraphs, ${post.body.length} characters${post.skipped.length ? `\n  skipped:  ${post.skipped.join("; ")}` : ""}`,
  );
}
const drafts = posts.filter((post) => !live(post));
console.log(`\nMapped ${posts.length} posts: ${posts.length - drafts.length} published, ${drafts.length} drafts waiting on republishing rights.`);
if (drafts.length) console.log(`Drafts: ${drafts.map((post) => `${post.slug} (${post.source})`).join("; ")}`);
if (missing.length) console.log(`Not imported (the live page does not resolve or has no known template): ${missing.join("; ")}`);

if (dryRun) {
  console.log("\nDry run only: nothing was written. Add --run (after the --) to write to the localhost database.");
  process.exit(0);
}

// 3. Write. Local database only (checked above).
const { getPayload } = await import("payload");
const { default: config } = await import("../payload.config");
const payload = await getPayload({ config });

/** A body as Lexical rich text, as the seed writes it: paragraphs on blank lines, [label](url) as links. */
function lexical(body: string) {
  const text = (value: string) => ({ type: "text", text: value, format: 0, detail: 0, mode: "normal", style: "", version: 1 });
  const runs = (value: string) =>
    value.split("\n").flatMap((line, i) => [...(i ? [{ type: "linebreak", version: 1 }] : []), ...(line ? [text(line)] : [])]);
  const node = { direction: "ltr", format: "", indent: 0 };
  return {
    root: {
      ...node,
      type: "root",
      version: 1,
      children: body
        .split(/\n{2,}/)
        .filter(Boolean)
        .map((paragraph) => ({
          ...node,
          type: "paragraph",
          version: 1,
          textFormat: 0,
          textStyle: "",
          children: newsInline(paragraph).flatMap((part) =>
            typeof part === "string"
              ? runs(part)
              : [{ ...node, type: "link", version: 3, fields: { linkType: "custom", url: part.href, newTab: false }, children: [text(part.label)] }],
          ),
        })),
    },
  };
}

/** The hero image as a bgc Media file, uploaded once: a re-run finds it by its source tag. */
async function heroMedia(image: { url: string; alt: string }): Promise<number | undefined> {
  const source = `live-import:${image.url.split("/").pop()}`;
  const found = await payload.find({ collection: "media", where: { source: { equals: source }, brand: { equals: "bgc" } }, limit: 1, depth: 0 });
  if (found.docs[0]) return found.docs[0].id;
  const bytes = await readOnce(image.url, true);
  if (!bytes) {
    console.warn(`  image not readable: ${image.url}`);
    return undefined;
  }
  const filePath = path.join(CACHE, `file-${image.url.split("/").pop()}`);
  writeFileSync(filePath, bytes);
  const doc = await payload.create({ collection: "media", data: { alt: image.alt, brand: "bgc", source, _status: "published" as const }, filePath });
  return doc.id;
}

let created = 0;
let updated = 0;
for (const post of posts) {
  const status = live(post) ? ("published" as const) : ("draft" as const);
  const image = post.image ? await heroMedia(post.image) : undefined;
  const data = {
    site: "bgc" as const,
    slug: post.slug,
    title: post.title,
    date: post.date,
    category: category(post),
    excerpt: post.excerpt,
    ...(image ? { image } : {}),
    imageAlt: post.image?.alt,
    author: post.author || undefined,
    body: lexical(post.body),
    _status: status,
  };
  const draft = status === "draft";
  const found = await payload.find({ collection: "news", where: { site: { equals: "bgc" }, slug: { equals: post.slug } }, limit: 1, draft: true, locale: "en" });
  if (found.docs[0]) {
    await payload.update({ collection: "news", id: found.docs[0].id, data: data as never, draft, locale: "en" });
    updated++;
  } else {
    await payload.create({ collection: "news", data: data as never, draft, locale: "en" });
    created++;
  }
}
console.log(`\nWrote the local database: ${created} created, ${updated} updated.`);
process.exit(0);
