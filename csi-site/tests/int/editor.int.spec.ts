import { getPayload, type Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'

import { saveQuoteRequest } from '@/lib/quotes'
import config from '@/payload.config'

let payload: Payload
let before: { quoteEmail?: string | null; partsEmail?: string | null }
const MARK = `test-${Date.now()}`
const quote = {
  siteName: 'Converting Systems Inc.', name: MARK, companyName: 'Test Co', phone: '', email: 'test@example.com',
  answers: { 'I need': 'Parts' }, message: 'Hello', page: '/contact', ipHash: MARK, spamReason: '',
}
const mine = () => payload.find({ collection: 'quote-requests', where: { name: { equals: MARK } }, sort: 'createdAt', pagination: false })

beforeAll(async () => {
  payload = await getPayload({ config: await config })
  const { quoteEmail, partsEmail } = await payload.findGlobal({ slug: 'site-settings' })
  before = { quoteEmail, partsEmail }
  await payload.updateGlobal({ slug: 'site-settings', data: { quoteEmail: 'sales@example.com', partsEmail: 'parts@example.com' } })
})
afterAll(async () => {
  await payload.updateGlobal({ slug: 'site-settings', data: before })
  await payload.delete({ collection: 'quote-requests', where: { name: { equals: MARK } } })
  await payload.delete({ collection: 'pages', where: { slug: { equals: MARK } } })
  await payload.delete({ collection: 'users', where: { email: { contains: MARK } } })
})

describe('what a visitor can reach', () => {
  const visitor = { overrideAccess: false } as const

  it('never quote requests, people or settings', async () => {
    await expect(payload.find({ collection: 'quote-requests', ...visitor })).rejects.toThrow()
    await expect(payload.find({ collection: 'users', ...visitor })).rejects.toThrow()
    await expect(payload.findGlobal({ slug: 'site-settings', ...visitor })).rejects.toThrow()
    await expect(payload.create({ collection: 'quote-requests', data: { name: MARK, phone: 'x', status: 'new' }, ...visitor })).rejects.toThrow()
  })

  it('no drafts, no changes', async () => {
    await payload.create({ collection: 'pages', data: { title: 'Secret', slug: MARK, _status: 'draft' } })
    const seen = await payload.find({ collection: 'pages', where: { slug: { equals: MARK } }, draft: true, ...visitor })
    expect(seen.docs).toEqual([])
    await expect(payload.updateGlobal({ slug: 'menus', data: { items: [] }, ...visitor })).rejects.toThrow()
  })
})

describe('people', () => {
  it('the first person ever is the admin; an editor edits, but cannot add people or make themselves admin', async () => {
    const empty = (await payload.count({ collection: 'users' })).totalDocs === 0
    const first = await payload.create({ collection: 'users', data: { email: `first-${MARK}@example.com`, password: `${MARK}-pw`, role: 'editor' } })
    expect(first.role).toBe(empty ? 'admin' : 'editor')
    const user = { ...(await payload.create({ collection: 'users', data: { email: `${MARK}@example.com`, password: `${MARK}-pw`, role: 'editor' } })), collection: 'users' as const }
    const as = { overrideAccess: false, user } as const
    await expect(payload.create({ collection: 'users', data: { email: `x${MARK}@example.com`, password: 'x', role: 'admin' }, ...as })).rejects.toThrow()
    await payload.update({ collection: 'users', id: user.id, data: { role: 'admin' }, ...as })
    expect((await payload.findByID({ collection: 'users', id: user.id })).role).toBe('editor')
    expect((await payload.find({ collection: 'quote-requests', ...as })).docs).toBeDefined()
    await expect(payload.delete({ collection: 'quote-requests', where: { name: { exists: true } }, ...as })).rejects.toThrow()
  })
})

describe('quote requests', () => {
  it('are saved, emailed with a reply address, and noted when the email fails', async () => {
    vi.stubEnv('RESEND_API_KEY', 'test')
    const send = vi.spyOn(payload, 'sendEmail').mockResolvedValueOnce(undefined)
    expect(await saveQuoteRequest(quote)).toBe(true)
    expect(send.mock.calls[0][0]).toMatchObject({ replyTo: 'test@example.com', subject: expect.stringContaining('Test Co') })
    send.mockRejectedValueOnce(new Error('domain not verified'))
    expect(await saveQuoteRequest(quote)).toBe(true)
    const { docs } = await mine()
    expect(docs[0]).toMatchObject({ status: 'new', need: 'Parts', emailProblem: '' })
    expect(docs[0].emailedTo).toBe('parts@example.com')
    expect(docs[1]).toMatchObject({ emailedTo: '', emailProblem: 'domain not verified' })
    send.mockRestore()
    vi.unstubAllEnvs()
  })

  it('parts go to the parts address, the rest to sales; without a parts address sales gets everything', async () => {
    vi.stubEnv('RESEND_API_KEY', 'test')
    const send = vi.spyOn(payload, 'sendEmail').mockResolvedValue(undefined)
    const to = async (need: string) => {
      await saveQuoteRequest({ ...quote, name: `${MARK}-to`, ipHash: '', answers: { 'I need': need } })
      return send.mock.calls.at(-1)![0].to
    }
    expect(await to('Parts')).toEqual(['parts@example.com'])
    expect(await to('A new machine')).toEqual(['sales@example.com'])
    await payload.updateGlobal({ slug: 'site-settings', data: { partsEmail: '' } })
    expect(await to('Parts')).toEqual(['sales@example.com'])
    send.mockRestore()
    vi.unstubAllEnvs()
    await payload.delete({ collection: 'quote-requests', where: { name: { equals: `${MARK}-to` } } })
  })

  it('spam is kept but marked: too many from one sender, or mostly links', async () => {
    for (let i = 0; i < 4; i++) await saveQuoteRequest(quote)
    await saveQuoteRequest({ ...quote, ipHash: `${MARK}-2`, message: 'http://a.co http://b.co http://c.co' })
    const { docs } = await mine()
    expect(docs.map((d) => d.status)).toEqual(['new', 'new', 'new', 'new', 'new', 'spam', 'spam'])
  })
})
