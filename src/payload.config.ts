// CSI's website editor, at <site>/admin: pages, machines, photos, the menu and the quote requests. The website reads
// everything from here (src/content/index.ts).
import { postgresAdapter } from '@payloadcms/db-postgres'
import { resendAdapter } from '@payloadcms/email-resend'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { CaseStudies } from './collections/CaseStudies'
import { MachineTypes } from './collections/MachineTypes'
import { Machines } from './collections/Machines'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { QuoteRequests } from './collections/QuoteRequests'
import { Users } from './collections/Users'
import { Banners } from './globals/Banners'
import { HomePage } from './globals/HomePage'
import { Menus } from './globals/Menus'
import { RebuildsPage } from './globals/RebuildsPage'
import { SiteSettings } from './globals/SiteSettings'
import { refreshed, refreshedGlobal } from './hooks/revalidate'
import { databaseConnection } from './lib/database'
import { previewed, previewedGlobal, previewUrl } from './lib/preview'
import { serverUrl, siteName } from './lib/site'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Photos go to Supabase Storage when S3_BUCKET is set, else to disk (local only).
// alwaysInsertFields keeps the plugin's database column either way, so the
// migrations are the same with and without storage switched on.
const s3 = s3Storage({
  enabled: Boolean(process.env.S3_BUCKET),
  alwaysInsertFields: true,
  collections: { media: true },
  bucket: process.env.S3_BUCKET || '',
  config: {
    endpoint: process.env.S3_ENDPOINT,
    region: process.env.S3_REGION,
    forcePathStyle: true, // Supabase Storage's S3 address needs this
    credentials: {
      accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
      secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
    },
  },
})

export default buildConfig({
  serverURL: serverUrl(),
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    // the browser tab and link previews show CSI, never a product name
    meta: {
      titleSuffix: ` | ${siteName()}`,
      description: `The website editor of ${siteName()}.`,
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/brand/csi-icon.svg' }],
      defaultOGImageType: 'off',
      openGraph: { title: 'Website editor', siteName: siteName(), description: `The website editor of ${siteName()}.` },
      robots: 'noindex, nofollow',
    },
    // the editor shows the site's own name, never a product name
    components: {
      beforeDashboard: ['/components/admin/Welcome#Welcome'],
      graphics: {
        Logo: '/components/admin/Logo#Logo',
        Icon: '/components/admin/Logo#Icon',
      },
      // "Sign in with Transparency Plus" above the password form, and a log-out that signs out of Transparency Plus too
      beforeLogin: ['/components/admin/TpSignIn#TpSignIn'],
      logout: { Button: '/components/admin/TpSignIn#TpLogOut' },
    },
    // plain initials instead of Gravatar, so no outside service sees editors' emails
    avatar: 'default',
    // the real website next to the form while editing
    livePreview: {
      collections: ['pages', 'machines', 'machine-types', 'case-studies'],
      globals: ['banners', 'home-page', 'rebuilds-page', 'menus'],
      url: ({ data, collectionConfig, globalConfig }) => previewUrl((collectionConfig || globalConfig)?.slug || '', data) || '',
      breakpoints: [
        { label: 'Phone', name: 'phone', width: 390, height: 844 },
        { label: 'Tablet', name: 'tablet', width: 820, height: 1180 },
        { label: 'Computer', name: 'computer', width: 1440, height: 900 },
      ],
    },
  },
  collections: [
    QuoteRequests,
    ...[Pages, Machines, MachineTypes, CaseStudies].map((c) => refreshed(previewed(c))),
    refreshed(Media),
    Users,
  ],
  globals: [...[Banners, HomePage, RebuildsPage, Menus].map((g) => refreshedGlobal(previewedGlobal(g))), SiteSettings],
  graphQL: { disable: true },
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: databaseConnection(),
    // The editor's tables live in their own "csi" schema: this Supabase project also holds the older shared editor,
    // in a schema called "payload" (never touch that one from here). Supabase's public Data API serves
    // the "public" schema with the anon key, so the editor's tables (users, forms) must never
    // sit there. Do not add "csi" to the Data API's exposed schemas.
    schemaName: 'csi',
    // the database is changed only by migrations (src/migrations), run before every build. The database check
    // (scripts/database-check.mjs) alone sets PAYLOAD_DB_PUSH=1 on a throwaway database, to compare what the
    // settings ask for with what the migrations build.
    push: process.env.PAYLOAD_DB_PUSH === '1',
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  email: process.env.RESEND_API_KEY
    ? resendAdapter({
        apiKey: process.env.RESEND_API_KEY,
        defaultFromAddress: process.env.EMAIL_FROM_ADDRESS || '',
        defaultFromName: process.env.EMAIL_FROM_NAME || siteName(),
      })
    : undefined,
  sharp,
  plugins: [s3],
})
