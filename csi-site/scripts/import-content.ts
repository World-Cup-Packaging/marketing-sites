// Fills a new, empty editor with CSI's content:  pnpm import-content
//   1. everything published in the editor CSI used before (read through its public address, the way the old site did)
//   2. for the parts never copied into that editor: the starting words in ./starting-content and the photos in /public
// Safe to run again: it only adds what's missing. It never changes the old editor.
//
// Optional settings:
//   IMPORT_ADMIN  email of the first admin. Always set it for the live site: an editor without accounts offers the
//                 admin account to whoever opens it first. Gets a random password (Transparency Plus sign-in or
//                 "Forgot password?" opens it).
//   IMPORT_FROM   the old editor's address
//   IMPORT_QUOTES a JSON file with the old editor's saved quote requests ({ "docs": [...] })
import crypto from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'

import config from '@payload-config'
import { getPayload, type CollectionSlug, type GlobalSlug } from 'payload'

import { bannerSlides, categories, home, machines, menu, pages, rebuilds } from './starting-content'

type Row = Record<string, unknown> & { id: number; slug?: string }
type Photo = { src: string; alt: string; caption?: string }

const FROM = (process.env.IMPORT_FROM || 'https://website-editor-sepia.vercel.app').replace(/\/$/, '')
const PUBLIC = path.resolve('public')
const MIME: Record<string, string> = {
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.gif': 'image/gif', '.pdf': 'application/pdf',
}
const mime = (name: string) => MIME[path.extname(name).toLowerCase()] ?? 'application/octet-stream'

const payload = await getPayload({ config })
const log = (s: string) => console.log(s)

if (process.env.IMPORT_ADMIN && (await payload.count({ collection: 'users' })).totalDocs === 0) {
  await payload.create({
    collection: 'users',
    data: { email: process.env.IMPORT_ADMIN, password: crypto.randomBytes(24).toString('base64url'), role: 'admin' },
  })
  log('First admin account made')
}

async function old(collection: string): Promise<Row[]> {
  const q = new URLSearchParams({ 'where[tenant.slug][equals]': 'csi', pagination: 'false', depth: '0', sort: 'sortOrder' })
  const res = await fetch(`${FROM}/api/${collection}?${q}`, { signal: AbortSignal.timeout(60_000) })
  if (!res.ok) throw new Error(`The old editor answered ${res.status} for ${collection}`)
  return ((await res.json()) as { docs: Row[] }).docs
}

// The types of what goes in are checked by the editor itself when saving, so the calls below stay loose.
const add = async (collection: CollectionSlug, data: object, file?: { data: Buffer; name: string }) => {
  const doc = await payload.create({
    collection,
    data: data as never,
    ...(file ? { file: { ...file, size: file.data.length, mimetype: mime(file.name) } } : {}),
  })
  const saved = (doc as { filename?: string }).filename
  if (file && saved !== file.name) throw new Error(`${file.name} was saved as ${saved}: stopped, so no file gets a wrong name`)
  return doc.id as number
}
const setGlobal = (slug: GlobalSlug, data: object) => payload.updateGlobal({ slug, data: { ...data, _status: 'published' } as never })
const ids = async (collection: CollectionSlug, by: string) =>
  new Map((await payload.find({ collection, pagination: false, depth: 0 })).docs.map((d) => [String((d as unknown as Row)[by]), d.id as number]))

// ---- Photos and PDFs ----
const media = await ids('media', 'filename')
const fromOld = new Map<number, number>() // old id -> new id
const oldMedia = await old('media')
let copied = 0
for (let i = 0; i < oldMedia.length; i += 6) {
  // downloads six at a time, saves one by one
  const files = await Promise.all(
    oldMedia.slice(i, i + 6).map(async (m) => {
      const name = String(m.filename)
      if (media.has(name)) return { m, name }
      const res = await fetch(new URL(String(m.url), FROM), { signal: AbortSignal.timeout(60_000) })
      if (!res.ok) throw new Error(`Couldn't download ${name} (${res.status})`)
      return { m, name, data: Buffer.from(await res.arrayBuffer()) }
    }),
  )
  for (const { m, name, data } of files) {
    if (data) {
      media.set(name, await add('media', { alt: m.alt }, { data, name }))
      copied++
    }
    fromOld.set(m.id, media.get(name)!)
  }
}
log(`Photos and PDFs from the old editor: ${copied} added, ${oldMedia.length - copied} already here`)

/** The library's copy of a file in /public, added when it isn't there yet. */
async function fileId(src: string | undefined, alt: string): Promise<number | undefined> {
  if (!src) return undefined
  const name = path.basename(src)
  if (!media.has(name)) {
    media.set(name, await add('media', { alt: alt || name }, { data: await fs.readFile(path.join(PUBLIC, src)), name }))
    log(`Added ${name} from /public`)
  }
  return media.get(name)
}
const pic = (x?: { src: string; alt: string }) => fileId(x?.src, x?.alt ?? '')
const each = async <T, R>(xs: T[] | undefined, f: (x: T) => Promise<R>) => {
  const out: R[] = []
  for (const x of xs ?? []) out.push(await f(x)) // one by one: a photo used twice is added once
  return out
}
const photos = (xs?: Photo[]) => each(xs, async (x) => ({ image: await pic(x), caption: x.caption }))
const lines = (xs?: string[]) => (xs ?? []).map((text) => ({ text }))
const paras = (xs?: string[]) => (xs ?? []).join('\n\n')

/** An old document, ready to save here: its photos point at the new library, its own ids are gone. */
const MEDIA_FIELDS = new Set(['image', 'file', 'before', 'after'])
function clean(v: unknown, key = ''): unknown {
  if (Array.isArray(v)) return v.map((x) => clean(x))
  if (v && typeof v === 'object')
    return Object.fromEntries(
      Object.entries(v)
        .filter(([k]) => !['id', 'tenant', 'createdAt', 'updatedAt', 'related', 'models'].includes(k))
        .map(([k, x]) => [k, clean(x, k)]),
    )
  if (typeof v === 'number' && MEDIA_FIELDS.has(key)) {
    if (!fromOld.has(v)) throw new Error(`A document uses photo ${v}, which the old library doesn't have`)
    return fromOld.get(v)
  }
  return v
}

/** Saves what isn't here yet, by web address. Returns old id -> new id. */
async function copy(collection: CollectionSlug, docs: Row[], extra: (d: Row) => object = () => ({})) {
  const here = await ids(collection, 'slug')
  const map = new Map<number, number>()
  let added = 0
  for (const d of docs) {
    const slug = String(d.slug)
    if (!here.has(slug)) {
      here.set(slug, await add(collection, { ...(clean(d) as object), slug, ...extra(d) }))
      added++
    }
    map.set(d.id, here.get(slug)!)
  }
  log(`${collection}: ${added} added from the old editor, ${docs.length - added} already here`)
  return { map, here }
}
const missing = <T,>(all: T[], slug: (x: T) => string, here: Map<string, number>) => all.filter((x) => !here.has(slug(x)))
const order = <T,>(all: T[], x: T) => (all.indexOf(x) + 1) * 10

// ---- Machines ----
const oldMachines = await old('machines')
const m = await copy('machines', oldMachines)
for (const x of missing(machines, (y) => y.slug, m.here)) {
  const id = await add('machines', {
    _status: 'published', sortOrder: order(machines, x), slug: x.slug, name: x.name, model: x.model, family: x.family, type: x.type,
    summary: x.summary, intro: paras(x.intro), offeredAs: x.offeredAs, keySpecs: x.keySpecs, standard: lines(x.standard),
    options: lines(x.options), safety: lines(x.safety), specs: x.specs, footprint: x.footprint, footprintNote: x.footprintNote,
    images: await photos(x.images), sheet: x.sheet ? { file: await fileId(x.sheet.href, x.sheet.title), title: x.sheet.title } : undefined,
  })
  m.here.set(x.slug, id)
  log(`machines: ${x.slug} added from the starting content`)
}
// links between machines, once they all exist
for (const doc of (await payload.find({ collection: 'machines', pagination: false, depth: 0 })).docs) {
  if (doc.related?.length) continue
  const before = oldMachines.find((o) => m.map.get(o.id) === doc.id)
  const related = before
    ? ((before.related as number[] | null) ?? []).map((id) => m.map.get(id))
    : (machines.find((x) => x.slug === doc.slug)?.related ?? []).map((s) => m.here.get(s))
  const found = related.filter((id): id is number => id != null)
  if (found.length) await payload.update({ collection: 'machines', id: doc.id, data: { related: found, _status: 'published' } })
}

// ---- Machine types ----
const t = await copy('machine-types', await old('machine-types'), (d) => ({
  models: ((d.models as number[] | null) ?? []).map((id) => m.map.get(id)).filter((id) => id != null),
}))
for (const c of missing(categories, (y) => y.slug, t.here)) {
  await add('machine-types', {
    _status: 'published', sortOrder: order(categories, c), slug: c.slug, name: c.name, eyebrow: c.eyebrow, summary: c.summary,
    intro: paras(c.intro), models: c.models.map((s) => m.here.get(s)).filter((id) => id != null), also: lines(c.also), needs: lines(c.needs),
    image: await pic(c.image), gallery: await photos(c.gallery),
    subcategories: await each(c.subcategories, async (s) => ({ title: s.title, body: s.body, href: s.href, image: await fileId(s.image, s.title) })),
  })
  log(`machine-types: ${c.slug} added from the starting content`)
}

// ---- Pages (the old editor called the web address "path") ----
const p = await copy('pages', (await old('pages')).map(({ path: address, ...d }) => ({ ...d, slug: String(address) }) as Row))
for (const x of missing(pages, (y) => y.path, p.here)) {
  await add('pages', {
    _status: 'published', sortOrder: order(pages, x), slug: x.path, title: x.title, eyebrow: x.eyebrow, summary: x.summary,
    gallery: await photos(x.gallery),
    blocks: await each(x.blocks, async (b) => ({
      heading: b.heading, body: paras(b.body), list: lines(b.list), tint: b.tint ?? false,
      cards: await each(b.cards, async (c) => ({ title: c.title, body: c.body, href: c.href, image: await fileId(c.image, c.title) })),
      beforeAfter: await each(b.beforeAfter, async (y) => ({ before: await pic(y.before), after: await pic(y.after), caption: y.caption })),
    })),
    sheets: await each(x.sheets, async (s) => ({ file: await fileId(s.href, s.title), title: s.title })),
    links: x.links ?? [], cta: x.cta ?? {}, needs: lines(x.needs),
  })
  log(`pages: ${x.path} added from the starting content`)
}
await copy('case-studies', await old('case-studies'))

// ---- The one-of-a-kind pages ----
async function global(slug: GlobalSlug, start: () => Promise<object>) {
  const now = (await payload.findGlobal({ slug, depth: 0 })) as { _status?: string }
  if (now._status === 'published') return log(`${slug}: already here`)
  const before = (await old(slug))[0]
  await setGlobal(slug, before ? (clean(before) as object) : await start())
  log(`${slug}: added from ${before ? 'the old editor' : 'the starting content'}`)
}
const pdf = async (x?: { href: string; title: string }) => (x ? { file: await fileId(x.href, x.title), title: x.title } : {})

await global('banners', async () => ({
  slides: await each(bannerSlides, async (s) => ({
    eyebrow: s.eyebrow, title: s.title, body: s.body, cta: s.cta, cta2: s.cta2 ?? {}, image: await pic(s.image),
    imageContain: s.image?.contain ?? false, badgeBig: s.badge?.big, badgeSmall: s.badge?.small,
  })),
}))
await global('home-page', async () => ({
  ...home,
  intro: { ...home.intro, cards: await each(home.intro.cards, async (c) => ({ ...c, image: await pic(c.image), contain: c.contain ?? false })) },
  rebuild: { ...home.rebuild, button: home.rebuild.button ?? {}, before: await pic(home.rebuild.before), after: await pic(home.rebuild.after) },
  service: { ...home.service, image: await pic(home.service.image) },
}))
await global('rebuilds-page', async () => ({
  ...rebuilds,
  beforeAfter: {
    ...rebuilds.beforeAfter,
    sets: await each(rebuilds.beforeAfter.sets, async (s) => ({
      title: s.title,
      views: await each(s.views, async (v) => ({ label: v.label, before: await pic(v.before), after: await pic(v.after) })),
    })),
  },
  services: { ...rebuilds.services, items: await each(rebuilds.services.items, async (x) => ({ ...x, sheet: await pdf(x.sheet) })) },
  featured: {
    ...rebuilds.featured,
    body: paras(rebuilds.featured.body), gallery: await photos(rebuilds.featured.gallery), sheet: await pdf(rebuilds.featured.sheet),
    columns: rebuilds.featured.columns.map((c) => ({ title: c.title, items: lines(c.items) })),
  },
}))
await global('menus', async () => ({
  items: menu.map((top) => ({
    label: top.label, href: top.href,
    dropdown: (top.children ?? []).map((d) => ({
      label: d.label, href: d.href, subitems: (d.children ?? []).map(({ label, href }) => ({ label, href })),
    })),
  })),
}))

// ---- Where quote requests go, and the ones already received ----
const settings = await payload.findGlobal({ slug: 'site-settings' })
if (!settings.quoteEmail) await payload.updateGlobal({ slug: 'site-settings', data: { quoteEmail: 'sales@convertingsystems.com' } })
if (process.env.IMPORT_QUOTES) {
  const { docs } = JSON.parse(await fs.readFile(process.env.IMPORT_QUOTES, 'utf8')) as { docs: Row[] }
  const here = new Set((await payload.find({ collection: 'quote-requests', pagination: false, depth: 0 })).docs.map((d) => `${d.createdAt} ${d.contact}`))
  const fresh = docs.filter((d) => !here.has(`${d.createdAt} ${d.contact}`))
  for (const d of fresh) await add('quote-requests', { ...(clean(d) as object), createdAt: d.createdAt })
  log(`Quote requests: ${fresh.length} added, ${docs.length - fresh.length} already here`)
}
log('Done.')
process.exit(0)
