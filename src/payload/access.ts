import type { Access, FieldAccess, PayloadRequest, Where } from "payload";
import type { Site } from "./sites";

/**
 * Who can do what in the CMS.
 *
 * Admins can do everything. Editors work only on documents whose `site` is one of their
 * sites, can't delete media, and can't change users, the header or the footer.
 * The Next app reads through Payload's Local API, which skips these rules, so they only
 * govern the admin at /cms and the REST API at /api/cms.
 */

type CmsUser = { id: number | string; role?: "admin" | "editor" | null; sites?: Site[] | null };

const userOf = (req: PayloadRequest) => (req.user ?? null) as CmsUser | null;

export const isAdmin = (req: PayloadRequest) => userOf(req)?.role === "admin";

const sitesOf = (req: PayloadRequest): Site[] => userOf(req)?.sites ?? [];

export const adminOnly: Access = ({ req }) => isAdmin(req);

export const adminOnlyField: FieldAccess = ({ req }) => isAdmin(req);

/** Anyone may read published documents; signed-in users see drafts too, editors only on their sites. */
export const readPublishedOrOwnSite: Access = ({ req }) => {
  if (isAdmin(req)) return true;
  const published: Where = { _status: { equals: "published" } };
  if (!req.user) return published;
  return { or: [published, { site: { in: sitesOf(req) } }] };
};

/** Signed-in users only: admins everywhere, editors on their sites. For collections with no public reads. */
export const readOwnSite: Access = ({ req }) => {
  if (isAdmin(req)) return true;
  if (!req.user) return false;
  return { site: { in: sitesOf(req) } };
};

/** Update and delete: admins everywhere, editors on their own sites. */
export const writeOwnSite: Access = ({ req }) => {
  if (isAdmin(req)) return true;
  if (!req.user) return false;
  return { site: { in: sitesOf(req) } };
};

/** Create: an editor can only create on one of their own sites. */
export const createOwnSite: Access = ({ req, data }) => {
  if (isAdmin(req)) return true;
  if (!req.user) return false;
  const site = (data as { site?: Site } | undefined)?.site ?? "bcc";
  return sitesOf(req).includes(site);
};

/** Media: editors upload and edit their own sites' files and shared ones. Only admins delete. */
export const writeOwnBrand: Access = ({ req }) => {
  if (isAdmin(req)) return true;
  if (!req.user) return false;
  return { brand: { in: [...sitesOf(req), "shared"] } };
};

export const createOwnBrand: Access = ({ req, data }) => {
  if (isAdmin(req)) return true;
  if (!req.user) return false;
  const brand = (data as { brand?: string } | undefined)?.brand ?? "bcc";
  return brand === "shared" || sitesOf(req).includes(brand as Site);
};

/** Users: admins manage everyone; an editor can read and update only their own account. */
export const adminOrSelf: Access = ({ req }) => {
  if (isAdmin(req)) return true;
  const user = userOf(req);
  if (!user) return false;
  return { id: { equals: user.id } };
};
