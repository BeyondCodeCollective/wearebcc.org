"use client";

import { RefreshRouteOnSave } from "@payloadcms/live-preview-react";
import { useRouter } from "next/navigation";

/**
 * Inside the admin's live preview, re-renders the page whenever the editor's draft saves.
 * Mounted only in draft mode (see the locale layout), so visitors never load it. The admin and
 * the site share an origin, which is the origin the admin posts its messages from.
 */
export function LivePreviewListener() {
  const router = useRouter();
  return <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={typeof window === "undefined" ? "" : window.location.origin} />;
}
