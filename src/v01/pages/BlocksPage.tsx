import type { BlocksPageContent, SectionBlock } from "../content/blocks.types";
import { About } from "../sections/About";
import { Events } from "../sections/Events";
import { Archive } from "../sections/events/Archive";
import { EventList as SessionList } from "../sections/events/EventList";
import { Hero as EventsHero } from "../sections/events/Hero";
import { NeverMiss } from "../sections/events/NeverMiss";
import { FilmLink } from "../sections/donate/FilmLink";
import { GiveHero } from "../sections/donate/GiveHero";
import { Questions } from "../sections/donate/Questions";
import { Statement as DonateStatement } from "../sections/donate/Statement";
import { Ways } from "../sections/donate/Ways";
import { Film } from "../sections/Film";
import { Hero } from "../sections/Hero";
import { Impact } from "../sections/Impact";
import { NextUp } from "../sections/NextUp";
import { PartnerCta } from "../sections/PartnerCta";
import { PartnersStrip } from "../sections/PartnersStrip";
import { Paths } from "../sections/Paths";
import { Programs } from "../sections/Programs";
import { SignupSentence } from "../sections/SignupSentence";
import { PageShell } from "../ui/PageShell";
import donate from "./Donate.module.css";

/**
 * When this module was loaded on the server: build time for a prerendered
 * page. Sections that hide past events start from it, then follow the
 * visitor's clock once the page is live in their browser.
 */
const RENDERED_AT = Date.now();

/** One CMS block as its v0.1 section. Next up and the logo strip take no id. */
function Section({ block }: { block: SectionBlock }) {
  switch (block.type) {
    case "hero":
      return <Hero id={block.id} content={block.content} />;
    case "nextUp":
      return <NextUp content={block.content} now={RENDERED_AT} />;
    case "programs":
      return <Programs id={block.id} content={block.content} now={RENDERED_AT} />;
    case "paths":
      return <Paths id={block.id} content={block.content} />;
    case "events":
      return <Events id={block.id} content={block.content} now={RENDERED_AT} />;
    case "about":
      return <About id={block.id} content={block.content} />;
    case "impact":
      return <Impact id={block.id} content={block.content} />;
    case "film":
      return <Film id={block.id} content={block.content} />;
    case "partners":
      return <PartnersStrip content={block.content} />;
    case "partnerCta":
      return <PartnerCta id={block.id} content={block.content} />;
    case "signup":
      return <SignupSentence id={block.id} content={block.content} />;
    case "eventsHero":
      return <EventsHero id={block.id} content={block.content} sessions={block.content.sessions} now={RENDERED_AT} />;
    case "sessionList":
      return <SessionList id={block.id} content={block.content} sessions={block.content.sessions} now={RENDERED_AT} />;
    case "archive":
      return <Archive id={block.id} content={block.content} />;
    case "neverMiss":
      return <NeverMiss id={block.id} content={block.content} />;
    case "donateGive":
      return <GiveHero content={block.content} />;
    case "donateStatement":
      return <DonateStatement content={block.content} />;
    case "donateFilm":
      return <FilmLink content={block.content} />;
    case "donateWays":
      return <Ways content={{ ...block.content, id: block.id }} />;
    case "donateQuestions":
      return <Questions content={block.content} />;
  }
}

/** Any page built from CMS blocks: the site header, its sections in block order, the footer. */
export function BlocksPage({ content }: { content: BlocksPageContent }) {
  return (
    <PageShell header={content.header} footer={content.footer} className={content.blocks.some((block) => block.type.startsWith("donate")) ? donate.page : undefined}>
      {content.blocks.map((block) => (
        <Section key={block.key} block={block} />
      ))}
    </PageShell>
  );
}
