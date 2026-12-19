import { learnMenu } from "./learn";
import { siteFooter, siteHeader } from "./site";

/** The Learn page. Sessions are added when it renders. */
export const learnPage = {
  header: siteHeader({ current: "Learn" }),
  footer: siteFooter(),
  eyebrow: "Open to everyone",
  headline: "Take a seat, or press play.",
  lede: "Sit in with a teacher, or work through a series at your own speed. Either way, there is a person to talk to.",
  menu: learnMenu,
  liveHeadline: "Live",
  onDemandHeadline: "On demand",
  video: "video",
  videos: "videos",
};
