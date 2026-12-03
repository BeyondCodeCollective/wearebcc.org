import type { BlocksPageContent, SectionBlock } from "../content/blocks.types";
import { About } from "../sections/About";
import { Board } from "../sections/about/Board";
import { BuildWithUs } from "../sections/about/BuildWithUs";
import { Council } from "../sections/about/Council";
import { Founder } from "../sections/about/Founder";
import { Hero as AboutHero } from "../sections/about/Hero";
import { Report } from "../sections/about/Report";
import { Team } from "../sections/about/Team";
import { WhatWeDo } from "../sections/about/WhatWeDo";
import { WhyHere } from "../sections/about/WhyHere";
import { Events } from "../sections/Events";
import { Archive } from "../sections/events/Archive";
import { EventList as SessionList } from "../sections/events/EventList";
import { Hero as EventsHero } from "../sections/events/Hero";
import { NeverMiss } from "../sections/events/NeverMiss";
import { Film } from "../sections/Film";
import { Hero } from "../sections/Hero";
import { Impact } from "../sections/Impact";
import { NextUp } from "../sections/NextUp";
import { PartnerCta } from "../sections/PartnerCta";
import { PartnersStrip } from "../sections/PartnersStrip";
import { Hero as BeyondHero } from "../sections/beyondReady/Hero";
import { Join as BeyondJoin } from "../sections/beyondReady/Join";
import { RolePicker } from "../sections/beyondReady/RolePicker";
import { Skills as BeyondSkills } from "../sections/beyondReady/Skills";
import { Week as BeyondWeek } from "../sections/beyondReady/Week";
import { Why as BeyondWhy } from "../sections/beyondReady/Why";
import { Faq as BeyondFaq } from "../sections/beyondShared/Faq";
import { BringCenter as CentersBring } from "../sections/centers/BringCenter";
import { Apply as GameApply } from "../sections/beyondTheGame/Apply";
import { Glance as GameGlance } from "../sections/beyondTheGame/Glance";
import { Hero as GameHero } from "../sections/beyondTheGame/Hero";
import { Path as GamePath } from "../sections/beyondTheGame/Path";
import { StagePicker as GameStages } from "../sections/beyondTheGame/StagePicker";
import { Story as GameStory } from "../sections/beyondTheGame/Story";
import { Team as GameTeam } from "../sections/beyondTheGame/Team";
import { CentersHero } from "../sections/centers/CentersHero";
import { Inside as CentersInside } from "../sections/centers/Inside";
import { JoinForm as CentersJoin } from "../sections/centers/JoinForm";
import { Locations as CentersLocations } from "../sections/centers/Locations";
import { Quote as CentersQuote } from "../sections/centers/Quote";
import { Stats as CentersStats } from "../sections/centers/Stats";
import { Company } from "../sections/partner/Company";
import { Contact as PartnerContact } from "../sections/partner/Contact";
import { PartnerHero } from "../sections/partner/PartnerHero";
import { WhoFor } from "../sections/partner/WhoFor";
import { Paths } from "../sections/Paths";
import { Programs } from "../sections/Programs";
import { SignupSentence } from "../sections/SignupSentence";
import { PageShell } from "../ui/PageShell";

/**
 * When this module was loaded on the server: build time for a prerendered
 * page. Sections that hide past events start from it, then follow the
 * visitor's clock once the page is live in their browser.
 */
const RENDERED_AT = Date.now();

/** One CMS block as its v0.1 section. Next up, the logo strip and the About sections take no id: Team, Board and Report carry theirs in their content. */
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
    case "aboutHero":
      return <AboutHero content={block.content} />;
    case "founder":
      return <Founder content={block.content} />;
    case "whatWeDo":
      return <WhatWeDo content={block.content} />;
    case "whyHere":
      return <WhyHere content={block.content} />;
    case "team":
      return <Team content={block.content} />;
    case "board":
      return <Board content={block.content} />;
    case "council":
      return <Council content={block.content} />;
    case "report":
      return <Report content={block.content} />;
    case "buildWithUs":
      return <BuildWithUs content={block.content} />;
    case "partnerHero":
      return <PartnerHero content={block.content} />;
    case "company":
      return <Company content={block.content} />;
    case "whoFor":
      return <WhoFor content={block.content} />;
    case "partnerContact":
      return <PartnerContact content={block.content} />;
    case "beyondHero":
      return <BeyondHero id={block.id} content={block.content} />;
    case "rolePicker":
      return <RolePicker id={block.id} content={block.content} />;
    case "beyondSkills":
      return <BeyondSkills id={block.id} content={block.content} />;
    case "beyondWeek":
      return <BeyondWeek id={block.id} content={block.content} />;
    case "beyondWhy":
      return <BeyondWhy id={block.id} content={block.content} />;
    case "beyondFaq":
      return <BeyondFaq id={block.id} content={block.content} />;
    case "beyondJoin":
      return <BeyondJoin id={block.id} content={block.content} />;
    case "centersHero":
      return <CentersHero content={block.content} />;
    case "centersLocations":
      return <CentersLocations content={block.content} />;
    case "centersInside":
      return <CentersInside content={block.content} />;
    case "centersStats":
      return <CentersStats content={block.content} />;
    case "centersQuote":
      return <CentersQuote content={block.content} />;
    case "centersJoin":
      return <CentersJoin content={block.content} />;
    case "centersBring":
      return <CentersBring content={block.content} />;
    case "gameHero":
      return <GameHero content={block.content} />;
    case "gameGlance":
      return <GameGlance content={block.content} now={RENDERED_AT} />;
    case "gameStages":
      return <GameStages id={block.id} content={block.content} />;
    case "gamePath":
      return <GamePath id={block.id} content={block.content} />;
    case "gameStory":
      return <GameStory id={block.id} content={block.content} />;
    case "gameTeam":
      return <GameTeam id={block.id} content={block.content} />;
    case "gameApply":
      return <GameApply id={block.id} content={block.content} />;
  }
}

/** Any page built from CMS blocks: the site header, its sections in block order, the footer. */
export function BlocksPage({ content }: { content: BlocksPageContent }) {
  return (
    <PageShell header={content.header} footer={content.footer}>
      {content.blocks.map((block) => (
        <Section key={block.key} block={block} />
      ))}
    </PageShell>
  );
}
