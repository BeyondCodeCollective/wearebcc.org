import type { Block } from "payload";

/**
 * The six month impact report: the static report page (public/impact-report.html) shown whole
 * inside the site header and footer. ImpactReportContent["report"] in src/v01/content/impactReport.ts,
 * rendered by src/v01/sections/impactReport/ReportFrame.
 */
export const ImpactReportFrame: Block = {
  slug: "impactReportFrame",
  interfaceName: "ImpactReportFrameBlock",
  fields: [
    { name: "src", type: "text", required: true, admin: { description: "The report's address, a file in public/." } },
    { name: "title", type: "text", required: true, admin: { description: "Read out by screen readers for the report frame." } },
  ],
};
