# World Cup, CSI and World Contract marketing sites

One codebase, three separate websites:

| Folder | Website | Company |
| --- | --- | --- |
| `apps/worldcup` | worldcuppack.com | World Cup Packaging (cup filling machines) |
| `apps/csi` | convertingsystems.com | Converting Systems Inc. and CSI-Parts |
| `apps/wcp` | worldcontractpack.com | World Contract Packagers (co-packing) |

The three sites share their building blocks (`packages/ui`) and their data code
(`packages/data`). Each site's name, colors, menu, phone number and quote form
questions live in one file: `apps/<site>/site.config.tsx`.

Products (machines) and case studies come from Supabase. Until Supabase is
connected, the sites show the starter content in `packages/data/src/seed.ts`.
Anything in [square brackets] on the sites is a placeholder waiting for real
photos, video or facts from the owners.

## Hosting on Vercel (one Vercel project per site)

For each of the three sites:

1. In Vercel, click **Add New > Project** and import this GitHub repository.
2. Set **Root Directory** to `apps/worldcup` (or `apps/csi`, `apps/wcp`).
3. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL`: from Supabase > Project Settings > API
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: the publishable (public) key from the same page
   - `NEXT_PUBLIC_SITE_URL`: the site's final address, for example `https://worldcuppack.com`
4. Click **Deploy**.

## Setting up Supabase (once)

1. Create a project in the Supabase organization.
2. Open **SQL Editor**, paste `supabase/migrations/0001_marketing_sites.sql`, and click **Run**.
3. Do the same with `supabase/seed.sql` to load the starter machines and case studies.

Staff can then edit machines and case studies in Supabase's **Table Editor**.
Changes show on the sites within an hour. Quote form submissions are saved in
the `quote_requests` table.

## For developers

```bash
pnpm install
pnpm dev:worldcup   # http://localhost:3001
pnpm dev:csi        # http://localhost:3002
pnpm dev:wcp        # http://localhost:3003
pnpm build          # builds all three
pnpm seed:sql       # rebuilds supabase/seed.sql from seed.ts
```

Stack: Next.js 16 (App Router) and TypeScript, Supabase, Vercel.
