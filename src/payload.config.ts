import path from "path";
import { fileURLToPath } from "url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { buildConfig } from "payload";
import sharp from "sharp";
import { Events } from "./payload/collections/Events";
import { Media } from "./payload/collections/Media";
import { News } from "./payload/collections/News";
import { Pages } from "./payload/collections/Pages";
import { Programs } from "./payload/collections/Programs";
import { Users } from "./payload/collections/Users";
import { Footers } from "./payload/collections/Footers";
import { Headers } from "./payload/collections/Headers";

const dirname = path.dirname(fileURLToPath(import.meta.url));

// Vercel previews get the CMS's own Neon database and Blob store under a PAYLOAD_ prefix,
// so they never touch the quiz database or the site's shared Blob store. PAYLOAD_DATABASE_URL wins
// over DATABASE_URI so a seed run with preview env vars is not redirected by a local .env.local.
export const databaseUrl = process.env.PAYLOAD_DATABASE_URL || process.env.DATABASE_URI || "";
// Connecting a Blob store with the PAYLOAD prefix names its token PAYLOAD_READ_WRITE_TOKEN.
const blobToken = process.env.PAYLOAD_READ_WRITE_TOKEN;

export default buildConfig({
  // /admin is already the quiz dashboard, so the CMS lives at /cms.
  routes: { admin: "/cms", api: "/api/cms" },
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: dirname,
      importMapFile: path.resolve(dirname, "app/(payload)/cms/importMap.js"),
    },
  },
  collections: [Pages, Events, Programs, News, Media, Users, Headers, Footers],
  // Every copy field holds English and Spanish (see localizeCopy). An empty Spanish field shows the English.
  localization: {
    locales: [
      { label: "English", code: "en" },
      { label: "Español", code: "es" },
    ],
    defaultLocale: "en",
    fallback: true,
  },
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  db: postgresAdapter({
    pool: { connectionString: databaseUrl },
    migrationDir: path.resolve(dirname, "payload/migrations"),
    // Schema changes go through migrations (payload migrate:create), never dev push.
    push: false,
  }),
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(blobToken),
      collections: { media: true },
      token: blobToken,
    }),
  ],
  sharp,
});
