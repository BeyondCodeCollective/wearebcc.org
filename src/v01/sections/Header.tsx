import Image from "next/image";
import { ArrowRight, CaretDown } from "@phosphor-icons/react/dist/ssr";
import type { HeaderContent } from "../content/types";
import { cx } from "../lib/cx";
import { MobileMenu } from "../ui/MobileMenu";
import p from "../ui/primitives.module.css";
import s from "./Header.module.css";

type Props = { content: HeaderContent };

/** The language the page is not in, or undefined when the page has no other. */
export const otherLanguage = (content: HeaderContent) => content.languages.find((language) => !language.current);
/** The language named in that language, and the label a screen reader gets. */
export const otherName = (lang: string) => (lang === "es" ? "Español" : "English");
export const otherLabel = (lang: string) => (lang === "es" ? "Ver esta página en español" : "View this page in English");

/** Sign in, then Donate, then the rest of the quick links, with Donate named once. */
const phoneQuickLinks = (content: HeaderContent) => {
  const rest = (content.quickLinks ?? []).filter((link) => link.href !== content.donate.href);
  return [...(content.signIn ? [content.signIn] : []), { label: content.donate.label, href: content.donate.href }, ...rest];
};

/**
 * Site header for v0.1 pages: the yellow bar with Donate (and the language link), then the bar with logo, primary nav,
 * language and sign-up. The yellow bar is desktop only; phones get one row (logo, Sign up, Menu) with Donate
 * and the language switch inside the Menu.
 */
export function Header({ content }: Props) {
  const other = otherLanguage(content);
  return (
    <>
      <div className={s.utility} data-surface="lemon">
        <p className={cx(p.mono, s.campaign)}>{content.campaign}</p>
        <a
          href={content.donate.href}
          className={s.donate}
          aria-current={content.donate.current ? "page" : undefined}
        >
          <span className={cx(p.mono, s.donatePill)}>
            {content.donate.label}
            <ArrowRight size={14} weight="bold" aria-hidden="true" />
          </span>
        </a>
        {other && (
          <a href={other.href} lang={other.lang} hrefLang={other.lang} aria-label={otherLabel(other.lang)} className={cx(p.mono, s.switch)}>
            {otherName(other.lang)}
          </a>
        )}
      </div>

      <header className={s.header} data-surface="paper">
      <div className={s.bar}>
        <a href={content.homeHref} aria-label={content.homeLabel} className={s.logo}>
          <Image
            src={content.logo.src}
            alt=""
            width={content.logo.width}
            height={content.logo.height}
            unoptimized
            priority
            className={s.logoImg}
          />
        </a>

        <nav aria-label={content.navLabel} className={cx(p.mono, s.nav)}>
          <ul className={s.navList}>
            {content.nav.map((item) => (
              <li key={item.label} className={s.item}>
                <a href={item.href} className={s.link}
                  aria-haspopup={item.children ? "true" : undefined}
                  aria-current={item.current ? "page" : undefined}
                >
                  {item.label}
                  {item.children && <CaretDown size={12} weight="bold" aria-hidden="true" className={s.caret} />}
                </a>
                {item.children && (
                  <ul className={s.menu}>
                    {item.children.map((child) => (
                      <li key={child.title}>
                        <a href={child.href} className={s.menuLink}>
                          <span className={cx(p.display, s.menuTitle)}>{child.title}</span>
                          <span className={s.menuText}>{child.description}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className={s.actions}>
          {content.signIn && (
            <a href={content.signIn.href} className={cx(p.mono, s.signIn)}>
              {content.signIn.label}
            </a>
          )}
          <a href={content.cta.href} className={cx(p.button, p.ink, s.cta)}>
            {content.cta.label}
          </a>
          <div className={s.mobile}>
            <MobileMenu
              label={content.menuLabel}
              navLabel={content.navLabel}
              nav={content.nav}
              languages={content.languages.map((language) => ({
                code: language.code,
                lang: language.lang,
                href: language.href,
                current: Boolean(language.current),
                label: otherName(language.lang),
                ariaLabel: otherLabel(language.lang),
              }))}
              quickLinks={phoneQuickLinks(content)}
            />
          </div>
        </div>
      </div>

      {content.phoneNav && (
        <div className={cx(p.mono, s.sub)}>
          <nav aria-label={content.phoneNavLabel}>
            <ul className={s.subList}>
              {content.nav
                .filter((item) => content.phoneNav!.includes(item.label))
                .map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className={s.subLink} aria-current={item.current ? "page" : undefined}>
                      {item.label}
                    </a>
                  </li>
                ))}
            </ul>
          </nav>
          <div className={s.subLanguages}>
            {content.languages.map((language, index) => (
              <span key={language.code}>
                {index > 0 && (
                  <span aria-hidden="true" className={s.divider}>
                    |
                  </span>
                )}
                <a
                  href={language.href}
                  lang={language.lang}
                  hrefLang={language.current ? undefined : language.lang}
                  aria-current={language.current ? "true" : undefined}
                  className={s.subLink}
                >
                  {language.code}
                </a>
              </span>
            ))}
          </div>
        </div>
      )}
      </header>
    </>
  );
}