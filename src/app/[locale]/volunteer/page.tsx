import { redirect } from "next/navigation";
import { signupFor } from "@/v01/content/site";

// Pulled for launch (Mica, 2026-12-01): the Volunteer page needs a rewrite. Until then, anyone who
// lands here goes to the sign-up form with "volunteer" picked. The page's content and CMS blocks
// are kept; restore this file from git history to bring it back.
export default function Page() {
  redirect(signupFor("volunteer"));
}
