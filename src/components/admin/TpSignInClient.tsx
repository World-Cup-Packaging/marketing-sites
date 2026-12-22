'use client'
// The "Sign in with Transparency Plus" button on the editor's sign-in page, and the log-out button that signs out
// of Transparency Plus too (one login for everything: signed in at one portal = signed in here, no click).
import { LogOutIcon } from '@payloadcms/ui'
import { useEffect, useState } from 'react'

// a quiet try at most once per 10 minutes per tab, and never right after signing out
const BLOCK = 'tp-auto-signin'
const TEN_MINUTES = 10 * 60 * 1000

const MESSAGES: Record<string, string> = {
  viewonly:
    'Your Transparency Plus account can see this website but not edit it. Ask your Transparency Plus contact for edit access.',
  error: 'Signing in with Transparency Plus didn’t work. Try again, or use your password below.',
  again: 'That sign-in took too long. Try again.',
}

export function TpSignInButton({ hub }: { hub: string }) {
  const [href, setHref] = useState('/api/users/sso/start')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const next = q.get('redirect') || '/admin'
    setHref(`/api/users/sso/start?next=${encodeURIComponent(next)}`)
    const tp = q.get('tp')
    if (tp) {
      // keep the address clean (a refresh then tries again, quietly)
      q.delete('tp')
      window.history.replaceState(null, '', `${window.location.pathname}${q.size ? `?${q}` : ''}`)
      return setMessage(MESSAGES[tp] || '')
    }
    if (Date.now() - Number(sessionStorage.getItem(BLOCK) || 0) < TEN_MINUTES) return
    sessionStorage.setItem(BLOCK, String(Date.now()))
    window.location.replace(`/api/users/sso/start?quiet=1&next=${encodeURIComponent(next)}`)
  }, [])

  return (
    <div style={{ marginBottom: 'calc(var(--base) * 1.5)' }}>
      {message && (
        <p role="alert" style={{ margin: '0 0 16px', padding: '12px 14px', borderRadius: 6, background: 'var(--theme-elevation-50)' }}>
          {message}
        </p>
      )}
      <a
        href={href}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          width: '100%',
          minHeight: 48,
          borderRadius: 6,
          background: '#fff',
          color: '#111',
          border: '1px solid var(--theme-elevation-150)',
          fontWeight: 600,
          textDecoration: 'none',
        }}
      >
        <img src={`${hub}/static/favicon.png`} alt="" width={24} height={24} style={{ borderRadius: 5 }} />
        Sign in with Transparency Plus
      </a>
      <p style={{ textAlign: 'center', margin: '18px 0 0', opacity: 0.7 }}>or use your password</p>
    </div>
  )
}

export function TpLogOutButton({ hub }: { hub: string }) {
  return (
    <a
      className="nav__log-out"
      href="/admin/logout"
      aria-label="Log out"
      title="Log out"
      onClick={async (e) => {
        e.preventDefault()
        sessionStorage.setItem(BLOCK, String(Date.now()))
        try {
          await fetch('/api/users/logout', { method: 'POST', credentials: 'include' })
        } catch {
          // signing out of Transparency Plus below ends this too, at the latest when the editor next checks
        }
        window.location.href = `${hub}/signout?to=${encodeURIComponent(window.location.origin)}`
      }}
    >
      <LogOutIcon />
    </a>
  )
}
