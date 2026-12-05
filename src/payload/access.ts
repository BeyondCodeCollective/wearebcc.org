import type { Access, FieldAccess, PayloadRequest, Where } from "payload";
import { defaultSite, type Site } from "./sites";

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

/** Matches documents whose `field` is one of the user's sites. An editor with no sites matches nothing. */
const onOwnSites = (req: PayloadRequest, field = "site"): Where | false => {
  const sites = sitesOf(req);
  return sites.length ? { [field]: { in: sites } } : false;
};

/** True when the incoming value is absent (left as it is) or one of the user's sites. */
const mayUse = (req: PayloadRequest, value: unknown) => value == null || sitesOf(req).includes(value as Site);

export const adminOnly: Access = ({ req }) => isAdmin(req);

export const adminOnlyField: FieldAccess = ({ req }) => isAdmin(req);

/**
 * The public reads published documents. A signed-in editor reads their own sites only, drafts
 * and published alike, so a bgc editor never sees bcc documents in the admin or the REST API.
 */
export const readPublishedOrOwnSite: Access = ({ req }) => {
  if (isAdmin(req)) return true;
  if (!req.user) return { _status: { equals: "published" } };
  return onOwnSites(req);
};

/** The public reads published documents; any signed-in user reads everything. For documents with no site of their own (media, header, footer). */
export const readPublishedOrSignedIn: Access = ({ req }) => (req.user ? true : { _status: { equals: "published" } });

/** Version history and drafts: admins everywhere, editors on their own sites. */
export const readVersionsOwnSite: Access = ({ req }) => {
  if (isAdmin(req)) return true;
  if (!req.user) return false;
  return onOwnSites(req, "version.site");
};

/** Signed-in users only: admins everywhere, editors on their sites. For collections with no public reads. */
export const readOwnSite: Access = ({ req }) => {
  if (isAdmin(req)) return true;
  if (!req.user) return false;
  return onOwnSites(req);
};

/** Update and delete: admins everywhere, editors on their own sites, and they can't move a document to a site that isn't theirs. */
export const writeOwnSite: Access = ({ req, data }) => {
  if (isAdmin(req)) return true;
  if (!req.user) return false;
  if (!mayUse(req, (data as { site?: unknown } | undefined)?.site)) return false;
  return onOwnSites(req);
};

/** Create: an editor can only create on one of their own sites. */
export const createOwnSite: Access = ({ req, data }) => {
  if (isAdmin(req)) return true;
  if (!req.user) return false;
  const site = (data as { site?: Site } | undefined)?.site ?? defaultSite(userOf(req));
  return sitesOf(req).includes(site);
};

/** Media: editors upload and edit their own sites' files and shared ones. Only admins delete. */
export const writeOwnBrand: Access = ({ req, data }) => {
  if (isAdmin(req)) return true;
  if (!req.user) return false;
  const brand = (data as { brand?: unknown } | undefined)?.brand;
  if (brand !== "shared" && !mayUse(req, brand)) return false;
  return { brand: { in: [...sitesOf(req), "shared"] } };
};

export const createOwnBrand: Access = ({ req, data }) => {
  if (isAdmin(req)) return true;
  if (!req.user) return false;
  const brand = (data as { brand?: string } | undefined)?.brand ?? defaultSite(userOf(req));
  return brand === "shared" || sitesOf(req).includes(brand as Site);
};

/** Users: admins manage everyone; an editor can read and update only their own account. */
export const adminOrSelf: Access = ({ req }) => {
  if (isAdmin(req)) return true;
  const user = userOf(req);
  if (!user) return false;
  return { id: { equals: user.id } };
};
