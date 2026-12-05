import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Logo } from "@/components/ui/logo";

export type LinkCardContent = {
  headline: string;
  lede: string;
  questions?: string;
  email: string;
  links: { label: string; blurb: string; href: string }[];
  qr: { title: string; body: string; alt: string; image: string; href: string };
  donate: { label: string; href: string };
  footer: string;
};

/**
 * The card someone gets handed at an event. Deliberately plain: no nav, no scroll, no animation.
 * It is a signpost that has to work on a stranger's phone, on venue wifi, in one look.
 */
export function LinkCard({ content }: { content: LinkCardContent }) {
  return (
    <main className="flex min-h-[100dvh] flex-col items-center bg-cobalt px-6 py-14">
      <div className="w-full max-w-md">
        <Logo variant="stacked" color="white" className="h-14 w-auto" />

        <h1 className="mt-8 font-heading text-[clamp(2.25rem,9vw,3rem)] leading-[0.9] text-off-white">{content.headline}</h1>
        <p className="mt-3 text-lg leading-relaxed text-off-white">{content.lede}</p>
        <p className="mt-2 text-lg leading-relaxed text-off-white">
          {content.questions}{" "}
          <a href={`mailto:${content.email}`} className="underline underline-offset-4 hover:text-electric-green">
            {content.email}
          </a>
        </p>

        <ul className="mt-9 flex flex-col gap-3">
          {content.links.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="flex items-start justify-between gap-4 bg-off-white p-5 transition-transform hover:-translate-y-0.5"
              >
                <span>
                  <span className="block font-heading text-2xl uppercase leading-none text-true-black">{item.label}</span>
                  <span className="mt-2 block text-base leading-relaxed text-true-black/70">{item.blurb}</span>
                </span>
                <ArrowUpRight size={22} weight="bold" className="mt-1 shrink-0 text-cobalt" />
              </a>
            </li>
          ))}
        </ul>

        {/* Below the links: she scrolls through those while talking, and the code is what she lands on at the
            end to hand the page over. Tapping opens the full-screen version for holding up. */}
        <a href={content.qr.href} className="mt-3 flex items-center gap-4 bg-off-white p-4 transition-transform hover:-translate-y-0.5">
          <Image src={content.qr.image} alt={content.qr.alt} width={780} height={780} priority unoptimized className="h-40 w-40 shrink-0" />
          <span>
            <span className="block font-heading text-2xl uppercase leading-none text-true-black">{content.qr.title}</span>
            <span className="mt-2 block text-base leading-snug text-true-black/70">{content.qr.body}</span>
          </span>
        </a>

        {/* Secondary on purpose. A QR that leads with "give us money" changes the conversation. */}
        <a
          href={content.donate.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 flex items-center justify-center gap-2 bg-electric-green px-6 py-4 font-mono text-sm uppercase tracking-wider text-true-black transition-transform hover:-translate-y-0.5"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          {content.donate.label}
        </a>

        <p className="mt-8 text-center font-mono text-sm uppercase tracking-wider text-off-white/90" style={{ fontFamily: "var(--font-mono)" }}>
          {content.footer}
        </p>
      </div>
    </main>
  );
}
