import { describe, expect, it } from 'vitest'

import config from '@/payload.config'
import { resetPasswordEmail, resetPasswordSubject } from '@/lib/reset-password-email'

describe('reset password email', () => {
  it('is the branded email, wired into the editor accounts', async () => {
    const users = (await config).collections.find((c) => c.slug === 'users')
    const auth = typeof users?.auth === 'object' ? users.auth : undefined
    const html = await auth?.forgotPassword?.generateEmailHTML?.({ token: 'tok123', user: { name: 'Steve' } })

    expect(await auth?.forgotPassword?.generateEmailSubject?.({})).toBe(resetPasswordSubject())
    expect(html).toContain('transparency-plus-email-wordmark.png')
    expect(html).toContain('/admin/reset/tok123')
    expect(html).toContain('Hi Steve,')
  })

  it('escapes the name', () => {
    const html = resetPasswordEmail({ url: 'https://example.test/admin/reset/x', name: '<b>x</b>' })
    expect(html).toContain('Hi &lt;b&gt;x&lt;/b&gt;,')
    expect(html).not.toContain('<b>x</b>')
  })
})
