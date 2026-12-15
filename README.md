# World Cup, CSI and World Contract marketing sites

One codebase, three separate websites:

| Folder | Website | Company |
| --- | --- | --- |
| `apps/worldcup` | worldcuppack.com | World Cup Packaging (cup filling machines) |
| `apps/csi` | convertingsystems.com | Converting Systems Inc. and CSI-Parts |
| `apps/wcp` | worldcontractpack.com | World Contract Packagers (co-packing) |
| `apps/cms` | (your choice, e.g. cms.transparency.plus) | The website editor (Payload) for all of the above |

The three sites share their building blocks (`packages/ui`) and their data code
(`packages/data`). Each site's name, colors, menu, phone number and quote form
questions live in one file: `apps/<site>/site.config.tsx`.

## The website editor (Payload)

`apps/cms` is one editor for every client website. Each website is a separate
**tenant**: its pages, machines, banner, case studies and photos are kept apart,
and a person only sees the websites listed on their account. Super admins see all
of them. Adding another client later is adding a row under **Settings > Websites**.

What the editor controls:

| In the editor | On the sites |
| --- | --- |
| Pages | CSI's text pages (rebuilds, add-ons, service, industries, about...) |
| Machines | CSI's machine pages; World Cup's machine list |
| Machine types | CSI's type pages (Dual Turret Winders, Bag Machines...) |
| Homepage banner | CSI's rotating homepage banner |
| Homepage | CSI's homepage sections under the banner |
| Rebuilds overview page | CSI's main Rebuilds page (/rebuilds) |
| Menu | CSI's menu (top of every page, and the footer) |
| Case studies | Case studies on every site |
| Photos & files | Photos and spec sheet PDFs (stored in Supabase Storage) |

Every edit has **Save draft** and **Publish changes**; only published content shows,
and the sites pick up changes within about a minute.

**Where content comes from.** A site reads the editor when its `CMS_URL` setting is set.
If it isn't set, or the editor can't be reached, the site shows the content written
in code (`packages/content/src/csi/*.ts` for CSI, `packages/data/src/seed.ts` for the
others), so a site never goes blank. The editor's **Load starting content** button
copies that same content, photos and PDFs included, into the editor.

Still in code for now: the World Cup and World Contract menus and homepages, and
everything on the World Contract site except case studies.

Anything in [square brackets] on the sites is a placeholder waiting for real
photos, video or facts from the owners.

## Setting up the editor (once)

1. **Supabase database.** In the Supabase project, click **Connect** at the top and copy the
   **Transaction pooler** connection string. Put your database password in it.
   The editor keeps its tables in their own `payload` schema, which Supabase does not
   expose through its public API.
2. **Supabase storage.** Storage > **New bucket** named `cms-media`, set to **Public**.
   Then Storage > **Settings** > **S3 Connection**: note the endpoint and region, and
   click **New access key**.
3. **Vercel.** Add New > Project, import this repository, set **Root Directory** to
   `apps/cms`, and add the settings listed in `apps/cms/.env.example`. Deploy. The
   first start creates the database tables by itself.
4. Open `https://<editor address>/admin`. The first account you create is the super admin.
5. On the editor's home screen, press **Load starting content**.
6. Add Carrie under **Settings > People**, with the three websites under **Websites**.
7. In each site's Vercel project, add `CMS_URL` = the editor's address (no `/admin`), and redeploy.

## Hosting on Vercel (one Vercel project per site)

For each of the three sites:

1. In Vercel, click **Add New > Project** and import this GitHub repository.
2. Set **Root Directory** to `apps/worldcup` (or `apps/csi`, `apps/wcp`).
3. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL`: from Supabase > Project Settings > API
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: the publishable (public) key from the same page
   - `NEXT_PUBLIC_SITE_URL`: the site's final address, for example `https://worldcuppack.com`
   - `CMS_URL`: the editor's address, once the editor is set up
4. Click **Deploy**.

## Setting up Supabase (once)

1. Create a project in the Supabase organization.
2. Open **SQL Editor**, paste `supabase/migrations/0001_marketing_sites.sql`, and click **Run**.
3. Do the same with `supabase/seed.sql` to load the starter machines and case studies.

Quote form submissions are saved in the `quote_requests` table. (The `products` and
`case_studies` tables are the older way to edit content; once `CMS_URL` is set, the
editor's content is used instead.)

## For developers

```bash
pnpm install
pnpm dev:cms        # http://localhost:3000/admin (needs apps/cms/.env, see .env.example)
pnpm dev:worldcup   # http://localhost:3001
pnpm dev:csi        # http://localhost:3002
pnpm dev:wcp        # http://localhost:3003
pnpm build          # builds all three
pnpm seed:sql       # rebuilds supabase/seed.sql from seed.ts
pnpm --filter cms payload migrate:create <name>   # after changing editor fields
pnpm --filter cms generate:importmap              # after adding editor components
```

When you change the editor's fields, create a migration (above) and commit it:
the deployed editor applies new migrations by itself when it starts.

Stack: Next.js 16 (App Router) and TypeScript, Payload 3 (multi-tenant), Supabase, Vercel.
