import path from "path";
import { fileURLToPath } from "url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { buildConfig } from "payload";
import sharp from "sharp";
import { Media } from "./payload/collections/Media";
import { Pages } from "./payload/collections/Pages";
import { Users } from "./payload/collections/Users";

const dirname = path.dirname(fileURLToPath(import.meta.url));

// Vercel previews get the CMS's own Neon database and Blob store under a PAYLOAD_ prefix,
// so they never touch the quiz database or the site's shared Blob store.
export const databaseUrl = process.env.DATABASE_URI || process.env.PAYLOAD_DATABASE_URL || "";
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
  collections: [Pages, Media, Users],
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
