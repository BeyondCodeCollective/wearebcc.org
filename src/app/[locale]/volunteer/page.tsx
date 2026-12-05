import { redirect } from "next/navigation";
import { langOf } from "@/v01/i18n/page";

// Pulled for launch (Mica, 2026-12-01): the Volunteer page needs a rewrite. Until then, anyone who
// lands here goes to the sign-up form with "volunteer" picked. The page's content and CMS blocks
// are kept; restore this file from git history to bring it back.
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  redirect(`/${langOf((await params).locale)}/sign-up?for=volunteer`);
}
