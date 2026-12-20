import type { BlocksPageContent, SectionBlock } from "../content/blocks.types";
import { BringCenter } from "../sections/centers/BringCenter";
import { Ways } from "../sections/donate/Ways";
import { PartnerHero } from "../sections/partner/PartnerHero";
import { Photo } from "../ui/Photo";
import { Section as Band } from "../ui/Section";
import simple from "./Simple.module.css";
import { About } from "../sections/About";
import { Board } from "../sections/about/Board";
import { BuildWithUs } from "../sections/about/BuildWithUs";
import { Council } from "../sections/about/Council";
import { Founder } from "../sections/about/Founder";
import { Hero as AboutHero } from "../sections/about/Hero";
import { Report } from "../sections/about/Report";
import { FreePartners as ImpactPartners } from "../sections/impact/FreePartners";
import { Hero as ImpactHero } from "../sections/impact/Hero";
import { Network as ImpactNetwork } from "../sections/impact/Network";
import { Quotes as ImpactQuotes } from "../sections/impact/Quotes";
import { Stories as ImpactStories } from "../sections/impact/Stories";
import impactStyles from "./Impact.module.css";
import { Team } from "../sections/about/Team";
import { WhatWeDo } from "../sections/about/WhatWeDo";
import { WhyHere } from "../sections/about/WhyHere";
import { CentersHero } from "../sections/centers/CentersHero";
import { Inside as CentersInside } from "../sections/centers/Inside";
import { JoinForm as CentersJoin } from "../sections/centers/JoinForm";
import { Locations as CentersLocations } from "../sections/centers/Locations";
import { Quote as CentersQuote } from "../sections/centers/Quote";
import { Stats as CentersStats } from "../sections/centers/Stats";
import { AboutShow as CodeAlongAbout } from "../sections/codeAlong/AboutShow";
import { BeFirst as CodeAlongBeFirst } from "../sections/codeAlong/BeFirst";
import { Episodes as CodeAlongEpisodes } from "../sections/codeAlong/Episodes";
import { Hero as CodeAlongHero } from "../sections/codeAlong/Hero";
import { Hosts as CodeAlongHosts } from "../sections/codeAlong/Hosts";
import { NowStreaming as CodeAlongStreaming } from "../sections/codeAlong/NowStreaming";
import { Stat as CodeAlongStat } from "../sections/codeAlong/Stat";
import { Teach as CodeAlongTeach } from "../sections/codeAlong/Teach";
import { Events } from "../sections/Events";
import { Archive } from "../sections/events/Archive";
import { EventList as SessionList } from "../sections/events/EventList";
import { Hero as EventsHero } from "../sections/events/Hero";
import { NeverMiss } from "../sections/events/NeverMiss";
import { Apply as BtgApply } from "../sections/beyondTheGame/Apply";
import { Glance as BtgGlance } from "../sections/beyondTheGame/Glance";
import { ClosingCta } from "../sections/generic/ClosingCta";
import { RichText } from "../sections/generic/RichText";
import { LinkCard } from "@/components/link-card";
import { LegalDoc } from "../sections/generic/LegalDoc";
import { ThreadBand } from "../sections/generic/ThreadBand";
import { VideoHero } from "../sections/generic/VideoHero";
import { StatsBand } from "../sections/generic/StatsBand";
import { NewsTeaser } from "../sections/generic/NewsTeaser";
import { ProgramFinder } from "../sections/generic/ProgramFinder";
import { CityMap } from "../sections/generic/CityMap";
import { Hero as BtgHero } from "../sections/beyondTheGame/Hero";
import { Path as BtgPath } from "../sections/beyondTheGame/Path";
import { StagePicker as BtgStages } from "../sections/beyondTheGame/StagePicker";
import { Story as BtgStory } from "../sections/beyondTheGame/Story";
import { Team as BtgTeam } from "../sections/beyondTheGame/Team";
import { Faq as BtgFaq } from "../sections/beyondShared/Faq";
import btg from "./BeyondTheGame.module.css";
import { FilmLink } from "../sections/donate/FilmLink";
import { GiveHero } from "../sections/donate/GiveHero";
import { Questions } from "../sections/donate/Questions";
import { Statement as DonateStatement } from "../sections/donate/Statement";
import { ReportFrame } from "../sections/impactReport/ReportFrame";
import { Film } from "../sections/Film";
import { Hero } from "../sections/Hero";
import { Impact } from "../sections/Impact";
import { NextUp } from "../sections/NextUp";
import { Company as PartnerCompany } from "../sections/partner/Company";
import { Contact as PartnerContact } from "../sections/partner/Contact";
import { WhoFor as PartnerWho } from "../sections/partner/WhoFor";
import { PartnerCta } from "../sections/PartnerCta";
import { PartnersStrip } from "../sections/PartnersStrip";
import { Paths } from "../sections/Paths";
import { Programs } from "../sections/Programs";
import { SignupSentence } from "../sections/SignupSentence";
import { Hero as BeyondReadyHero } from "../sections/beyondReady/Hero";
import { ProgramWaitlist } from "../sections/ProgramWaitlist";
import { Join as BeyondReadyJoin } from "../sections/beyondReady/Join";
import { RolePicker } from "../sections/beyondReady/RolePicker";
import { Facilitator as BeyondReadyFacilitator } from "../sections/beyondReady/Facilitator";
import { Proof as BeyondReadyProof } from "../sections/beyondReady/Proof";
import { Skills as BeyondReadySkills } from "../sections/beyondReady/Skills";
import { Week as BeyondReadyWeek } from "../sections/beyondReady/Week";
import { Why as BeyondReadyWhy } from "../sections/beyondReady/Why";
import { Faq } from "../sections/beyondShared/Faq";
import { Signup } from "../sections/Signup";
import { Breadcrumb as SignupBreadcrumb } from "../sections/signup/Breadcrumb";
import { NextSteps as SignupSteps } from "../sections/signup/NextSteps";
import { Tiles as SignupTiles } from "../sections/signup/Tiles";
import { PageShell } from "../ui/PageShell";
import donate from "./Donate.module.css";
import br from "./BeyondReady.module.css";
import partnerStyles from "./Partner.module.css";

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
      return <BringCenter content={block.content} />;
    case "btgHero":
      return <BtgHero content={block.content} />;
    case "btgGlance":
      return <BtgGlance content={block.content} now={RENDERED_AT} />;
    case "btgStages":
      return <BtgStages id={block.id} content={block.content} />;
    case "btgPath":
      return <BtgPath id={block.id} content={block.content} />;
    case "btgStory":
      return <BtgStory id={block.id} content={block.content} />;
    case "btgTeam":
      return <BtgTeam id={block.id} content={block.content} />;
    case "btgFaq":
      return <BtgFaq id={block.id} content={block.content} />;
    case "btgApply":
      return <BtgApply id={block.id} content={block.content} />;
    case "btmHero":
      return (
        <>
          <PartnerHero content={block.content.hero} actions={block.content.actions} />
          {block.content.image && (
            <Band pad="none" className={simple.band}>
              <Photo image={block.content.image} sizes="(min-width: 1440px) 1360px, 94vw" priority className={simple.photo} />
            </Band>
          )}
        </>
      );
    case "btmWays":
      return <Ways content={{ id: block.id, headline: block.content.headline, items: block.content.items }} surface={block.content.surface} />;
    case "btmClosing":
      return <BringCenter content={block.content} />;
    // The Code Along sections set their own ids (top, episodes, signup), which its links rely on.
    case "codeAlongHero":
      return <CodeAlongHero content={block.content} />;
    case "codeAlongStreaming":
      return <CodeAlongStreaming content={block.content} />;
    case "codeAlongStat":
      return <CodeAlongStat content={block.content} />;
    case "codeAlongEpisodes":
      return <CodeAlongEpisodes content={block.content} />;
    case "codeAlongAbout":
      return <CodeAlongAbout content={block.content} />;
    case "codeAlongHosts":      return <CodeAlongHosts content={block.content} />;
    case "codeAlongTeach":
      return <CodeAlongTeach content={block.content} />;
    case "codeAlongBeFirst":
      return <CodeAlongBeFirst content={block.content} />;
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
    case "beyondReadyHero":
      return <BeyondReadyHero id={block.id} content={block.content} />;
    case "beyondReadyProof":
      return <BeyondReadyProof id={block.id} content={block.content} />;
    case "beyondReadyFacilitator":
      return <BeyondReadyFacilitator id={block.id} content={block.content} />;
    case "beyondReadyRoles":
      return <RolePicker id={block.id} content={block.content} />;
    case "beyondReadySkills":
      return <BeyondReadySkills id={block.id} content={block.content} />;
    case "beyondReadyWeek":
      return <BeyondReadyWeek id={block.id} content={block.content} />;
    case "beyondReadyWhy":
      return <BeyondReadyWhy id={block.id} content={block.content} />;
    case "beyondReadyFaq":
      return <Faq id={block.id} content={block.content} />;
    case "programWaitlist":
      return <ProgramWaitlist id={block.id} content={block.content} />;
    case "beyondReadyJoin":
      return <BeyondReadyJoin id={block.id} content={block.content} />;
    case "impactReportFrame":
      return <ReportFrame content={block.content} />;
    case "impactHero":
      return <ImpactHero content={block.content} />;
    case "impactNetwork":
      return <ImpactNetwork content={block.content} />;
    case "impactStories":
      return <ImpactStories content={block.content} />;
    case "impactQuotes":
      return <ImpactQuotes content={block.content} />;
    case "impactPartners":
      return <ImpactPartners content={block.content} />;
    case "partnerHero":
      return <PartnerHero content={block.content} />;
    case "partnerCompany":
      return <PartnerCompany content={block.content} />;
    case "partnerWho":
      return <PartnerWho content={block.content} />;
    case "partnerContact":
      return <PartnerContact content={block.content} />;
    case "signupBreadcrumb":
      return <SignupBreadcrumb {...block.content} />;
    case "signupForm":
      return <Signup id={block.id} content={block.content} heading="h1" />;
    case "signupSteps":
      return <SignupSteps headline={block.content.headline} steps={block.content.steps} />;
    case "signupTiles":
      return <SignupTiles tiles={block.content.tiles} />;
    case "volunteerHero":
      return <PartnerHero content={block.content.hero} actions={block.content.actions} />;
    case "volunteerWays":
      return <Ways content={{ ...block.content, id: block.id }} surface={block.content.surface} />;
    case "volunteerClosing":
      return <BringCenter content={block.content} />;
    case "glance":
      return <BtgGlance content={block.content} now={RENDERED_AT} />;
    case "faq":
      return <Faq id={block.id} content={block.content} />;
    case "closingCta":
      return <ClosingCta id={block.id} content={block.content} />;
    case "richText":
      return <RichText id={block.id} content={block.content} />;
    case "threadBand":
      return <ThreadBand content={block.content} />;
    case "videoHero":
      return <VideoHero content={block.content} id={block.id} />;
    case "statsBand":
      return <StatsBand content={block.content} id={block.id} />;
    case "newsTeaser":
      return <NewsTeaser content={block.content} id={block.id} />;
    case "programFinder":
      return <ProgramFinder content={block.content} id={block.id} />;
    case "cityMap":
      return <CityMap content={block.content} id={block.id} />;
    case "legalDoc":
      return <LegalDoc id={block.id} content={block.content} />;
    case "linkCard":
      return <LinkCard content={block.content} />;
  }
}

/** Any page built from CMS blocks: the site header, its sections in block order, the footer. */
export function BlocksPage({ content }: { content: BlocksPageContent }) {
  const has = (test: (type: string) => boolean) => content.blocks.some((block) => test(block.type));
  const pageClass = has((type) => type.startsWith("btg"))
    ? btg.page
    : has((type) => type === "btmHero" || type === "volunteerHero")
      ? simple.page
      : has((type) => type.startsWith("donate"))
        ? donate.page
        : has((type) => type.startsWith("beyondReady"))
          ? br.page
          : has((type) => type === "partnerHero")
            ? partnerStyles.page
            : has((type) => type === "impactHero")
              ? impactStyles.page
              : undefined;
  return (
    <PageShell header={content.header} footer={content.footer} className={pageClass}>
      {content.blocks.map((block) => (
        <Section key={block.key} block={block} />
      ))}
    </PageShell>
  );
}