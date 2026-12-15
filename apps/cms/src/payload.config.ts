import { postgresAdapter } from "@payloadcms/db-postgres";
import { multiTenantPlugin } from "@payloadcms/plugin-multi-tenant";
import { s3Storage } from "@payloadcms/storage-s3";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";
import { isSuperAdmin } from "./access";
import { Banners } from "./collections/Banners";
import { CaseStudies } from "./collections/CaseStudies";
import { MachineTypes } from "./collections/MachineTypes";
import { Machines } from "./collections/Machines";
import { Media } from "./collections/Media";
import { Pages } from "./collections/Pages";
import { Tenants } from "./collections/Tenants";
import { Users } from "./collections/Users";
import { migrations } from "./migrations";
import { loadStarterContent } from "./seed";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const env = process.env;

export default buildConfig({
  serverURL: env.NEXT_PUBLIC_SERVER_URL || undefined,
  secret: env.PAYLOAD_SECRET || "",
  admin: {
    user: Users.slug,
    meta: { titleSuffix: " · Website editor" },
    // Plain initials instead of Gravatar, so no outside service sees editors' emails.
    avatar: "default",
    importMap: { baseDir: dirname },
    components: { beforeDashboard: ["/components/Welcome#Welcome"] },
  },
  collections: [Pages, Machines, MachineTypes, CaseStudies, Banners, Media, Tenants, Users],
  db: postgresAdapter({
    pool: { connectionString: env.DATABASE_URI, max: 3 },
    // Kept in its own "payload" schema, away from Supabase's public API.
    schemaName: "payload",
    migrationDir: path.resolve(dirname, "migrations"),
    // Updates the database tables automatically when a new version is deployed.
    prodMigrations: migrations,
    push: false,
  }),
  sharp,
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  graphQL: { disable: true },
  endpoints: [
    {
      path: "/load-starter-content",
      method: "post",
      handler: async (req) => {
        if (!isSuperAdmin(req.user)) return Response.json({ error: "Only a super admin can do this." }, { status: 403 });
        try {
          const log = await loadStarterContent(req.payload, env.CSI_SITE_URL);
          return Response.json({ log });
        } catch (e) {
          req.payload.logger.error(e);
          return Response.json({ error: `Stopped part way: ${(e as Error).message}` }, { status: 500 });
        }
      },
    },
  ],
  plugins: [
    multiTenantPlugin({
      tenantsSlug: "tenants",
      tenantSelectorLabel: "Website",
      collections: {
        pages: {},
        machines: {},
        "machine-types": {},
        "case-studies": {},
        media: {},
        banners: { isGlobal: true },
      },
      userHasAccessToAllTenants: (user) => isSuperAdmin(user),
    }),
    // Photos and PDFs go to Supabase Storage (S3-compatible) when it's set up.
    s3Storage({
      enabled: Boolean(env.S3_BUCKET),
      collections: {
        media: {
          prefix: "media",
          disablePayloadAccessControl: true,
          generateFileURL: ({ filename, prefix }) => `${env.S3_PUBLIC_URL?.replace(/\/+$/, "")}/${prefix ? `${prefix}/` : ""}${filename}`,
        },
      },
      bucket: env.S3_BUCKET || "",
      config: {
        endpoint: env.S3_ENDPOINT,
        region: env.S3_REGION || "us-east-1",
        forcePathStyle: true,
        credentials: { accessKeyId: env.S3_ACCESS_KEY_ID || "", secretAccessKey: env.S3_SECRET_ACCESS_KEY || "" },
      },
    }),
  ],
});
