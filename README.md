# Converting Systems Inc. website

CSI's website and its editor, in one project (Next.js + Payload + Supabase). The design, pages and photos belong to
CSI and are never reused for another company.

- **Website:** `src/app/(frontend)`, design in `src/ui`, colors and contact details in `src/site.config.tsx`.
- **Editor** (`/admin`): pages, machines, machine types, case studies, photos, homepage, banner, rebuilds page, menu,
  quote requests. Sign in with Transparency Plus; a password is only the backup.
- **Words and photos** come from the editor (`src/content/index.ts`). Changing `scripts/starting-content` changes nothing
  on the site: it only fills a new, empty editor.
- **Quote form:** saved under Quote requests, then emailed (`src/lib/quotes.ts`). Spam is kept but marked.
- **Old convertingsystems.com addresses:** `legacy-redirects.ts`. Keep them at least a year after the domain moves.
- **Google** only lists the site on its own domain (`indexable()` in `src/lib/seo.ts`), never on *.vercel.app.

## Work on it here

```
docker compose up -d
pnpm install
copy .env.example .env      (set PAYLOAD_SECRET)
pnpm migrate
pnpm import-content
pnpm dev
```

`pnpm test`, `pnpm typecheck`, `pnpm lint`. After changing the editor's fields: `pnpm generate:migration <name>` and
`pnpm generate:types`. First fill of a live database: `scripts/fill-live-database.ps1`.

### Variables

| Name | What it is | Secret |
| --- | --- | --- |
| `DATABASE_URL` | Supabase transaction pooler address, includes the database password | yes |
| `PAYLOAD_SECRET` | Long random string, new for every site (`openssl rand -base64 32`) | yes |
| `NEXT_PUBLIC_SERVER_URL` | The site's public address, no slash at the end (live builds; a Vercel preview uses its own address) | no |
| `SITE_NAME` | Shown in the editor's tab title and header | no |
| `S3_BUCKET`, `S3_ENDPOINT`, `S3_REGION` | Supabase Storage bucket and its S3 address | no |
| `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | Supabase Storage S3 keys | yes |
| `RESEND_API_KEY` | Resend key for this site | yes |
| `EMAIL_FROM_ADDRESS`, `EMAIL_FROM_NAME` | Sender of form emails and password resets | no |
| `TP_SIGNIN_CLIENT_ID`, `TP_SIGNIN_CLIENT_SECRET`, `TP_SIGNIN_SITE_CLIENT` (the client id, e.g. `converting-systems`) | "Sign in with Transparency Plus" in the editor, Production only. Made on our server: `tp-portal add site-<id> sites "<site> editor" https://<domain>/api/users/sso/callback client_secret_post for=<client>`. Who may edit = their Sites role (editor/manager) | yes (secret) |

## Handover

Nothing is exported or rebuilt: each project moves to the client's account as it is.

1. The client creates their own GitHub, Vercel, Supabase and Resend accounts (on the
   paid plans above) and invites Transparency Plus where we keep helping.
2. **GitHub:** Settings > Transfer ownership to the client's account or organization.
3. **Supabase:** Project Settings > General > Transfer project to the client's organization.
   The database address and keys stay the same.
4. **Vercel:** Project Settings > Transfer to the client's team. Environment variables move
   with the project; check them after the move and reconnect the GitHub repository if asked.
5. **Resend:** add and verify the client's domain in their own Resend, make a new key, and
   replace `RESEND_API_KEY` in Vercel.
6. **Rotate the secrets** we have seen: Supabase database password (update `DATABASE_URL`),
   Storage S3 keys, and `PAYLOAD_SECRET` (this signs everyone out once).
7. **Domain:** if it isn't in the client's name yet, transfer it; point it at the client's
   Vercel project.
8. **Editor:** make the client's own account an admin. Remove ours, or keep one support
   account the client can delete at any time.
9. Redeploy once and check: the site loads, `/admin` sign-in works, a photo uploads, a test
   form arrives by email.

The other way round (Own your tech → Hosted) is the same steps in reverse.
