import { NextRequest, NextResponse } from "next/server";
import { performUnsubscribe, verifyUnsubscribe, SITE } from "@/lib/unsubscribe";

export const dynamic = "force-dynamic";

function page(request: NextRequest, extra: Record<string, string>) {
  const q = request.nextUrl.searchParams;
  const params = new URLSearchParams({ e: q.get("e") ?? "", t: q.get("t") ?? "", ...extra });
  return new URL(`/en/unsubscribe?${params}`, request.nextUrl.origin || SITE);
}

/** Someone opened the one-click URL in a browser. Show the confirm page; a GET never unsubscribes. */
export async function GET(request: NextRequest) {
  return NextResponse.redirect(page(request, {}), 303);
}

/**
 * Two callers: a mail client's one-click button (RFC 8058, body
 * "List-Unsubscribe=One-Click") and the confirm button on our own page
 * (which adds confirm=1 and wants to land back on the page).
 */
export async function POST(request: NextRequest) {
  const q = request.nextUrl.searchParams;
  const email = verifyUnsubscribe(q.get("e"), q.get("t"));
  const fromPage = (await request.text().catch(() => "")).includes("confirm=1");

  if (!email) {
    return fromPage ? NextResponse.redirect(page(request, {}), 303) : NextResponse.json({ ok: false }, { status: 400 });
  }
  const { ok } = await performUnsubscribe(email);
  if (fromPage) return NextResponse.redirect(page(request, ok ? { done: "1" } : { failed: "1" }), 303);
  return NextResponse.json({ ok }, { status: ok ? 200 : 502 });
}
