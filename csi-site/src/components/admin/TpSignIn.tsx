// "Sign in with Transparency Plus" in the editor: shown only where it's set up (see src/lib/tp-signin.ts).
import { Logout } from '@payloadcms/ui'

import { hubUrl, tpSignInOn } from '@/lib/tp-signin'

import { TpLogOutButton, TpSignInButton } from './TpSignInClient'

export function TpSignIn() {
  return tpSignInOn() ? <TpSignInButton hub={hubUrl()} /> : null
}

export function TpLogOut() {
  return tpSignInOn() ? <TpLogOutButton hub={hubUrl()} /> : <Logout />
}
