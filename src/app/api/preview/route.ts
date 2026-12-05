import config from "@payload-config";
import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { getPayload } from "payload";
import { timingSafeEqual } from "crypto";

/**
 * Turns on Next's draft mode, then sends the visitor to the page they asked to preview, where
 * the site renders the latest draft of the page, the header and the footer. Gated by a
 * signed-in CMS user (the admin's live preview iframe sends their cookie) or, for a link to
 * share with a reviewer, ?secret= matching PREVIEW_SECRET. With neither, nothing is enabled.
 * /api/preview?exit=1 turns draft mode off again.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const draft = await draftMode();

  if (searchParams.get("exit")) {
    draft.disable();
    return redirect(safePath(searchParams.get("path")));
  }

  const secret = process.env.PREVIEW_SECRET;
  const given = searchParams.get("secret") ?? "";
  let allowed = Boolean(secret) && given.length === secret!.length && timingSafeEqual(Buffer.from(given), Buffer.from(secret!));
  if (!allowed) {
    try {
      const payload = await getPayload({ config });
      const { user } = await payload.auth({ headers: request.headers });
      allowed = Boolean(user);
    } catch {
      allowed = false;
    }
  }
  if (!allowed) return new Response("Not allowed to preview.", { status: 403 });

  draft.enable();
  redirect(safePath(searchParams.get("path")));
}

/** Only a path on this site: one slash first, never a protocol-relative or absolute URL. */
function safePath(path: string | null): string {
  return path && /^\/(?![/\\])/.test(path) ? path : "/en";
}
