// "Sign in with Transparency Plus" for the editor (<site>/admin): the same login as every Transparency Plus portal
// (accounts.transparency.plus). The hub says which websites a person may edit (their Sites role: editor or manager;
// the Transparency Plus team may edit every site). The first time someone signs in this way they get an editor
// account here (matched by email if they already have one). The password login stays, as a backup.
//
// On only where TP_SIGNIN_CLIENT_ID, TP_SIGNIN_CLIENT_SECRET and TP_SIGNIN_SITE_CLIENT (whose site this is, e.g.
// transparency-plus: only that client's Sites editors/managers get in, whatever the hub sends) are set (the live site: the hub only knows its live
// address). Preview builds and local copies keep the password login.
import crypto from 'node:crypto'
import type { Endpoint, PayloadRequest } from 'payload'
import { getFieldsToSign, jwtSign } from 'payload'
import { addSessionToUser, generatePayloadCookie } from 'payload/shared'

import { serverUrl } from './site'

export const hubUrl = () => (process.env.TP_ACCOUNTS_URL || 'https://accounts.transparency.plus').replace(/\/$/, '')
export const tpSignInOn = () =>
  !!(
    process.env.TP_SIGNIN_CLIENT_ID &&
    process.env.TP_SIGNIN_CLIENT_SECRET &&
    process.env.TP_SIGNIN_SITE_CLIENT &&
    process.env.PAYLOAD_SECRET
  )

const callbackUrl = () => `${serverUrl()}/api/users/sso/callback`
const COOKIE = 'tp-signin'
const TEN_MINUTES = 10 * 60 * 1000

const b64 = (b: Buffer) => b.toString('base64url')
const mac = (s: string) =>
  b64(crypto.createHmac('sha256', process.env.PAYLOAD_SECRET || '').update(`tp-signin:${s}`).digest())

type Pending = { state: string; verifier: string; next: string; quiet: boolean; exp: number }

/** The sign-in in progress, kept in a signed cookie for 10 minutes (no server storage needed). */
function seal(p: Pending) {
  const s = b64(Buffer.from(JSON.stringify(p)))
  return `${s}.${mac(s)}`
}
function unseal(v: string | undefined): Pending | null {
  const [s, m] = (v || '').split('.')
  if (!s || !m) return null
  const a = Buffer.from(mac(s))
  const b = Buffer.from(m)
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null
  try {
    const p = JSON.parse(Buffer.from(s, 'base64url').toString('utf8')) as Pending
    return p.exp > Date.now() ? p : null
  } catch {
    return null
  }
}

function cookieValue(req: PayloadRequest, name: string) {
  for (const part of (req.headers.get('cookie') || '').split(';')) {
    const i = part.indexOf('=')
    if (i > 0 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim())
  }
  return undefined
}
const signinCookie = (value: string, maxAge: number) =>
  `${COOKIE}=${value}; Path=/api/users/sso; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${serverUrl().startsWith('https:') ? '; Secure' : ''}`

/** Only pages of the editor itself, never another site. */
const safeNext = (n: string | null | undefined) =>
  typeof n === 'string' && /^\/admin(\/|\?|$)/.test(n) && !/\/\/|\\/.test(n) ? n : '/admin'

function goTo(path: string, cookies: string[] = []) {
  const res = new Response(null, { status: 303, headers: { location: `${serverUrl()}${path}`, 'cache-control': 'no-store' } })
  for (const c of cookies) res.headers.append('set-cookie', c)
  return res
}

/** Step 1: off to the Transparency Plus login (quiet=1: only if already signed in there, no page shown). */
const start: Endpoint = {
  path: '/sso/start',
  method: 'get',
  handler: async (req) => {
    if (!tpSignInOn()) return goTo('/admin/login')
    const quiet = req.searchParams.get('quiet') === '1'
    const state = b64(crypto.randomBytes(18))
    const verifier = b64(crypto.randomBytes(32))
    const q = new URLSearchParams({
      client_id: process.env.TP_SIGNIN_CLIENT_ID || '',
      redirect_uri: callbackUrl(),
      response_type: 'code',
      scope: 'openid email profile',
      state,
      code_challenge: b64(crypto.createHash('sha256').update(verifier).digest()),
      code_challenge_method: 'S256',
    })
    if (quiet) q.set('prompt', 'none')
    const pending = seal({ state, verifier, next: safeNext(req.searchParams.get('next')), quiet, exp: Date.now() + TEN_MINUTES })
    const res = new Response(null, { status: 303, headers: { location: `${hubUrl()}/auth?${q}`, 'cache-control': 'no-store' } })
    res.headers.append('set-cookie', signinCookie(pending, 600))
    return res
  },
}

type HubPerson = {
  email?: string
  email_verified?: boolean
  name?: string
  tp_staff?: boolean
  tp_access?: { client: string; role: string }[]
}

/** Step 2: back from the Transparency Plus login: check who it is and what they may do, then sign them in here. */
const callback: Endpoint = {
  path: '/sso/callback',
  method: 'get',
  handler: async (req) => {
    const clear = signinCookie('', 0)
    const back = (tp: string) => goTo(`/admin/login?tp=${tp}`, [clear])
    if (!tpSignInOn()) return goTo('/admin/login', [clear])
    const pending = unseal(cookieValue(req, COOKIE))
    const q = req.searchParams
    if (!pending || !q.get('state') || q.get('state') !== pending.state) return back('again')
    // quiet try and not signed in there: just show the sign-in page
    if (q.get('error')) return back(pending.quiet ? 'none' : 'error')

    let person: HubPerson
    try {
      const tokenRes = await fetch(`${hubUrl()}/token`, {
        method: 'POST',
        headers: { 'content-type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          grant_type: 'authorization_code',
          code: q.get('code') || '',
          redirect_uri: callbackUrl(),
          client_id: process.env.TP_SIGNIN_CLIENT_ID || '',
          client_secret: process.env.TP_SIGNIN_CLIENT_SECRET || '',
          code_verifier: pending.verifier,
        }),
        signal: AbortSignal.timeout(15_000),
      })
      if (!tokenRes.ok) throw new Error(`token ${tokenRes.status}`)
      const { access_token } = (await tokenRes.json()) as { access_token?: string }
      const meRes = await fetch(`${hubUrl()}/me`, {
        headers: { authorization: `Bearer ${access_token}` },
        signal: AbortSignal.timeout(15_000),
      })
      if (!meRes.ok) throw new Error(`me ${meRes.status}`)
      person = (await meRes.json()) as HubPerson
    } catch (err) {
      req.payload.logger.error({ err, msg: 'Sign in with Transparency Plus failed' })
      return back('error')
    }

    const email = String(person.email || '').trim().toLowerCase()
    if (!email || person.email_verified !== true) return back('error')
    // only this site's own client counts (the hub copy is registered for it too); the team may edit everything
    const siteClient = process.env.TP_SIGNIN_SITE_CLIENT
    const mayEdit =
      person.tp_staff === true ||
      (person.tp_access || []).some((a) => a.client === siteClient && (a.role === 'editor' || a.role === 'manager'))
    if (!mayEdit) return back('viewonly')
    const runsIt =
      person.tp_staff === true || (person.tp_access || []).some((a) => a.client === siteClient && a.role === 'manager')
    const role = runsIt ? 'admin' : 'editor'

    const { payload } = req
    const collection = payload.collections.users.config
    type Person = NonNullable<PayloadRequest['user']>
    const find = async () =>
      (await payload.db.findOne({ collection: 'users', req, where: { email: { equals: email } } })) as Person | null
    let user = await find()
    if (!user) {
      // first time: an editor account for them (a long random password nobody knows; "Forgot password?" sets one)
      await payload.create({
        collection: 'users',
        data: { email, name: person.name || email.split('@')[0], password: b64(crypto.randomBytes(24)), role },
        overrideAccess: true,
        req,
      })
      user = await find()
      if (!user) return back('error')
    } else if ((user as { role?: string }).role !== role) {
      // the hub decides: someone who is no longer a manager there is no longer an admin here
      await payload.update({ collection: 'users', id: user.id, data: { role }, overrideAccess: true, req })
      user = await find()
      if (!user) return back('error')
    }

    // what Payload's own login does after a correct password: a session on the user, then the signed cookie
    const { sid } = await addSessionToUser({ collectionConfig: collection, payload, req, user })
    const { token } = await jwtSign({
      fieldsToSign: getFieldsToSign({ collectionConfig: collection, email, sid, user }),
      secret: payload.secret,
      tokenExpiration: collection.auth.tokenExpiration,
    })
    const payloadCookie = generatePayloadCookie({
      collectionAuthConfig: collection.auth,
      cookiePrefix: payload.config.cookiePrefix,
      token,
    })
    return goTo(pending.next, [clear, payloadCookie])
  },
}

export const tpSignInEndpoints: Endpoint[] = [start, callback]
