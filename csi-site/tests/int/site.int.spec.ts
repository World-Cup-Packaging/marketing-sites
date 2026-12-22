import { afterEach, describe, expect, it, vi } from 'vitest'

import { serverUrl } from '@/lib/site'

describe('serverUrl', () => {
  afterEach(() => vi.unstubAllEnvs())

  it('live builds use the site address', () => {
    vi.stubEnv('VERCEL_ENV', 'production')
    vi.stubEnv('VERCEL_URL', 'site-abc123-team.vercel.app')
    vi.stubEnv('NEXT_PUBLIC_SERVER_URL', 'https://example.com/')
    expect(serverUrl()).toBe('https://example.com')
  })

  it('a preview build uses its own address, so its editor previews its own code', () => {
    vi.stubEnv('VERCEL_ENV', 'preview')
    vi.stubEnv('VERCEL_BRANCH_URL', '')
    vi.stubEnv('VERCEL_URL', 'site-abc123-team.vercel.app')
    vi.stubEnv('NEXT_PUBLIC_SERVER_URL', 'https://old-branch-team.vercel.app')
    expect(serverUrl()).toBe('https://site-abc123-team.vercel.app')
  })

  it("a preview build prefers its work copy's fixed address (one sign-in per work copy)", () => {
    vi.stubEnv('VERCEL_ENV', 'preview')
    vi.stubEnv('VERCEL_URL', 'site-abc123-team.vercel.app')
    vi.stubEnv('VERCEL_BRANCH_URL', 'site-git-ai-faq-team.vercel.app')
    expect(serverUrl()).toBe('https://site-git-ai-faq-team.vercel.app')
  })

  it('locally it falls back to localhost', () => {
    vi.stubEnv('VERCEL_ENV', '')
    vi.stubEnv('VERCEL_URL', '')
    vi.stubEnv('VERCEL_BRANCH_URL', '')
    vi.stubEnv('NEXT_PUBLIC_SERVER_URL', '')
    expect(serverUrl()).toBe('http://localhost:3000')
  })
})
