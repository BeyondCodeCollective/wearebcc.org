import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { SITE_COOKIE, isProductionHost, siteFromHost } from "./lib/site-host";
import { isSiteEventsPath, learnEventsUrl } from "./lib/lxp-events";

const intlMiddleware = createMiddleware(routing);

const BTG_DECK = "/decks/beyond-the-game_2026-08.html";
const INNOVATE_IT_DECK = "/decks/innovate-it-github-projects.html";

// Decks that are shareable with no gate at all. Everything else under /decks
// is partner-only. Add a path here ONLY when the deck is cleared to be public:
// there is no second check behind this, and no gate page fronting it.
const UNGATED_DECKS = new Set([BTG_DECK, INNOVATE_IT_DECK]);

/** The bgc site (wearebgc.org). Its pages live under /bgc, in English only with no locale prefix. */
function bgcRequest(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  // Merch is sold on the BGC shop, so /merch is a hop out. Only here, in the bgc branch: bcc has no /merch.
  if (pathname === "/merch" || pathname === "/merch/") return NextResponse.redirect("https://shop.wearebgc.org/", 308);
  // Rewritten, not redirected: the address bar keeps the clean path. A bgc visitor never
  // reaches a bcc route, so /en/volunteer on this host is looked up as a bgc page and 404s.
  const url = new URL(`/bgc${pathname === "/" ? "" : pathname}${search}`, request.url);
  return NextResponse.rewrite(url);
}

export default function middleware(request: NextRequest) {
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  // ?site=bgc on a preview or local host switches this browser to the bgc site; ?site=bcc switches back.
  // Production hosts ignore it. The cookie is a convenience, never a gate: nothing is private on either site.
  const asked = request.nextUrl.searchParams.get("site");
  const switching = !isProductionHost(host ?? "") && (asked === "bgc" || asked === "bcc");
  const site = siteFromHost(host, switching ? asked : request.cookies.get(SITE_COOKIE)?.value);
  // The bcc site has its own events page. The bgc site has none: only a permanent hop to its LXP calendar.
  if ((site === "bgc" || (switching && asked === "bgc")) && isSiteEventsPath(request.nextUrl.pathname)) {
    return NextResponse.redirect(learnEventsUrl("bgc"), 308);
  }
  if (site === "bgc" || (switching && asked === "bgc")) {
    const response = bgcRequest(request);
    if (switching) response.cookies.set(SITE_COOKIE, "bgc", { path: "/", sameSite: "lax" });
    return response;
  }
  // The old Team page is a leftover from the previous site (old nav, old quote). The new team lives on About,
  // so bcc visitors and old links land there. Done here, not in next.config, so the bgc host can serve its own /team.
  if (request.nextUrl.pathname === "/team" || request.nextUrl.pathname === "/en/team") {
    return NextResponse.redirect(new URL("/en/about#team", request.url), 308);
  }
  // The bgc route tree is not a bcc page: /bgc and /bgc/... are only reachable through the rewrite above.
  if (/^\/bgc(?=\/|$)/.test(request.nextUrl.pathname)) {
    return NextResponse.rewrite(new URL("/en/not-found", request.url));
  }
  if (switching && asked === "bcc") {
    const response = NextResponse.redirect(new URL(request.nextUrl.pathname, request.url));
    response.cookies.delete(SITE_COOKIE);
    return response;
  }
  // The Beyond the Game deck is shared as /beyond-the-game-deck. Rewritten, not
  // redirected, so the clean path is what stays in the address bar. Handled here
  // rather than in next.config because middleware runs before config rewrites,
  // so the intl locale redirect would otherwise claim the path first.
  const bare = request.nextUrl.pathname.replace(/^\/(en|es)(?=\/|$)/, "");
  if (bare === "/beyond-the-game-deck") {
    return NextResponse.rewrite(new URL(BTG_DECK, request.url));
  }
  // Innovate IT session deck (GitHub Projects & legacy code), public, shared as /innovate-it.
  if (bare === "/innovate-it") {
    return NextResponse.rewrite(new URL(INNOVATE_IT_DECK, request.url));
  }
  // Instagram link-in-bio landing page (static), shared as /join; /ig is the short link.
  if (bare === "/join") {
    return NextResponse.rewrite(new URL("/join/index.html", request.url));
  }
  // Board Q4 page (static, public/board-q4). Redirected to the file, not
  // rewritten: its images use relative paths, which only resolve from /board-q4/.
  if (bare === "/board-q4") {
    return NextResponse.redirect(new URL("/board-q4/index.html", request.url));
  }
  if (bare === "/ig") {
    return NextResponse.redirect(
      new URL("/join?utm_source=instagram&utm_medium=social&utm_campaign=linkinbio", request.url),
    );
  }
  // The six month impact report is shared as /impact-report: the site page that
  // frames the static report (/impact-report.html) in the site header and footer.
  if (bare === "/impact-report") {
    const spanish = /^\/es(?=\/|$)/.test(request.nextUrl.pathname);
    return NextResponse.rewrite(new URL(spanish ? "/es/impact-report" : "/en/impact-report", request.url));
  }
  // The Beyond Code Collective overview deck, public at /beyond-code-overview.
  // Kept out of search with a noindex tag in the file itself.
  if (bare === "/beyond-code-overview") {
    return NextResponse.rewrite(new URL("/beyond-code-overview.html", request.url));
  }
  // The dated path the filename used to imply, for links already sent.
  if (bare === "/beyond-the-game_2026-08") {
    return NextResponse.redirect(new URL("/beyond-the-game-deck", request.url));
  }

  // Partner-only static decks: require the gate cookie set by
  // /api/partner-gate, otherwise bounce to the gated viewer page.
  // Board reports have their own gate: the partner cookie must never open them.
  if (request.nextUrl.pathname.startsWith("/decks/board/")) {
    if (request.cookies.get("bcc-board-gate")?.value === "1") {
      return NextResponse.next();
    }
    const deck = request.nextUrl.pathname.split("/")[3] ?? "";
    return NextResponse.redirect(new URL(`/board/${deck}`, request.url));
  }
  if (request.nextUrl.pathname.startsWith("/decks/")) {
    if (UNGATED_DECKS.has(request.nextUrl.pathname)) {
      return NextResponse.next();
    }
    if (request.cookies.get("bcc-partner-gate")?.value === "1") {
      return NextResponse.next();
    }
    // Bounce to the viewer page that fronts this deck, so the gate a visitor
    // lands on matches the deck they asked for.
    const slug = request.nextUrl.pathname
      .replace("/decks/", "")
      .replace(/\.html$/, "");
    return NextResponse.redirect(new URL(`/${slug}`, request.url));
  }
  // The overview PDF: same idea, separate cookie, so the wider overview
  // audience does not also get the partner decks.
  if (request.nextUrl.pathname.startsWith("/overview/")) {
    if (request.cookies.get("bcc-overview-gate")?.value === "1") {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL("/beyond-overview", request.url));
  }

  // Serve English at "/" with a 200 instead of a 307 to /en. Ad platforms and
  // crawlers treat a redirecting landing URL as a destination mismatch, and
  // Google Ad Grants disallow a submitted domain that redirects. /en stays the
  // canonical URL (see page metadata), so this is not duplicate content. A
  // visitor who has already chosen Spanish (NEXT_LOCALE cookie) still goes
  // through the intl middleware and lands on /es.
  if (
    request.nextUrl.pathname === "/" &&
    request.cookies.get("NEXT_LOCALE")?.value !== "es"
  ) {
    return NextResponse.rewrite(new URL("/en", request.url));
  }

  return intlMiddleware(request);
}

export const config = {
  // Match everything except API routes, Next internals, and files with an
  // extension, so bare paths like /partners or /code-along get a locale.
  // /decks/:path* is matched explicitly (despite the extension) so the
  // partner-gate cookie check above runs for gated static decks.
  // icon/apple-icon are Next's extensionless metadata routes — the intl
  // redirect must not touch them or the favicon 404s on every page.
  matcher: [
    "/((?!api|cms|_next|_vercel|icon|apple-icon|.*\\..*).*)",
    "/decks/:path*",
    // Matched explicitly despite the extension, so the cookie check above runs
    // before the PDF is served.
    "/overview/:path*",
  ],
};
