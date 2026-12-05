import { redirect } from "next/navigation";
import { langOf } from "@/v01/i18n/page";

/**
 * Impact is hidden for now (Mica, 2026-11-23): this address and the links that
 * pointed at it go to the impact report. The page itself is kept in
 * src/v01/pages/Impact.tsx for when it comes back.
 */
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  redirect(`/${langOf((await params).locale)}/impact-report`);
}
