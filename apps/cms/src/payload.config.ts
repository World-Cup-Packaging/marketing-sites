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
import { HomePage } from "./collections/HomePage";
import { Menus } from "./collections/Menus";
import { Pages } from "./collections/Pages";
import { RebuildsPage } from "./collections/RebuildsPage";
import { QuoteRequests } from "./collections/QuoteRequests";
import { Tenants } from "./collections/Tenants";
import { Users } from "./collections/Users";
import { quoteIntake } from "./endpoints/quoteIntake";
import { migrations } from "./migrations";
import { previewPaths, previewUrl } from "./preview";
import { loadStarterContent } from "./seed";
import type { CollectionConfig } from "payload";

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
    // Side-by-side preview of the real website while editing (the "Live Preview" button).
    livePreview: {
      collections: Object.keys(previewPaths),
      url: async ({ data, collectionConfig, req }) => (collectionConfig ? await previewUrl(collectionConfig.slug, data, req) : null) ?? "",
      breakpoints: [
        { name: "phone", label: "Phone", width: 390, height: 844 },
        { name: "tablet", label: "Tablet", width: 820, height: 1180 },
        { name: "desktop", label: "Computer", width: 1440, height: 900 },
      ],
    },
  },
  collections: [QuoteRequests, Pages, Machines, MachineTypes, CaseStudies, Banners, HomePage, RebuildsPage, Menus, Media, Tenants, Users].map(withPreview),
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
    quoteIntake,
    {
      // Unpublished content for a website in preview mode. Asked for by the website's
      // server with the shared PREVIEW_SECRET, never by browsers.
      path: "/preview-content/:collection",
      method: "get",
      handler: async (req) => {
        const secret = env.PREVIEW_SECRET;
        if (!secret || req.headers.get("x-preview-secret") !== secret) return Response.json({ error: "Not allowed." }, { status: 401 });
        const collection = String(req.routeParams?.collection ?? "");
        const company = req.searchParams.get("company") ?? "";
        if (!(collection in previewPaths || collection === "case-studies") || !/^[a-z0-9-]+$/.test(company)) return Response.json({ error: "Unknown collection or website." }, { status: 400 });
        const depth = Math.min(Number(req.searchParams.get("depth") ?? 1) || 0, 2);
        const result = await req.payload.find({
          collection: collection as "pages",
          where: { "tenant.slug": { equals: company } },
          draft: true,
          pagination: false,
          depth,
          sort: "sortOrder",
          overrideAccess: true,
        });
        return Response.json({ docs: result.docs }, { headers: { "Cache-Control": "no-store" } });
      },
    },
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
        "home-page": { isGlobal: true },
        "rebuilds-page": { isGlobal: true },
        menus: { isGlobal: true },
        "quote-requests": {},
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

/** Adds the Preview button and autosave (so Live Preview updates as you type) to collections the websites can preview. */
function withPreview(c: CollectionConfig): CollectionConfig {
  if (!(c.slug in previewPaths)) return c;
  const drafts = typeof c.versions === "object" && c.versions.drafts ? c.versions.drafts : true;
  return {
    ...c,
    admin: { ...c.admin, preview: (doc, { req }) => previewUrl(c.slug, doc as Record<string, unknown>, req) },
    versions: {
      ...(typeof c.versions === "object" ? c.versions : {}),
      drafts: { ...(typeof drafts === "object" ? drafts : {}), autosave: { interval: 800 } },
    },
  };
}
