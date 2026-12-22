// Opens a page with its unpublished changes. Only for people signed in to the editor:
// everyone else is sent to the editor's sign-in.
import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'

import config from '@payload-config'

export async function GET(req: Request) {
  const url = new URL(req.url)
  const raw = url.searchParams.get('path') || '/'
  // only our own pages: one leading slash, no "//" or "\" tricks that lead to another site
  const path = /^\/(?![/\\])[^\s]*$/.test(raw) ? raw : '/'

  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: req.headers })
  if (!user) redirect(`/admin/login?redirect=${encodeURIComponent(`/next/preview?path=${path}`)}`)

  ;(await draftMode()).enable()
  redirect(path)
}
