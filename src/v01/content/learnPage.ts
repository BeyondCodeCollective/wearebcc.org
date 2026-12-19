import { learnMenu } from "./learn";
import { siteFooter, siteHeader } from "./site";

/** The Learn page. Sessions are added when it renders. */
export const learnPage = {
  header: siteHeader({ current: "Learn" }),
  footer: siteFooter(),
  eyebrow: "Open to everyone",
  headline: "Take a seat, or press play.",
  lede: "Sit in with a teacher, or work through a series at your own speed. Either way, there is a person to talk to.",
  why: [
    { lead: "Free.", body: "Every seat is free, in the room or on video." },
    { lead: "No prerequisite.", body: "Start where you are. Live sessions have a teacher in the room." },
    { lead: "A real next step.", body: "Build an app, make a game, or work toward a CompTIA certification." },
  ],
  menu: learnMenu,
  liveHeadline: "Live",
  showAll: "Show all",
  onDemandHeadline: "On demand",
  video: "video",
  videos: "videos",
};
