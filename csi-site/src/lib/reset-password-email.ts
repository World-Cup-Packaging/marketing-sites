// The editor's "reset your password" email, in the same branded layout as the other
// Transparency Plus emails (Social, Studio, the sign-in hub).
// Email clients ignore most CSS, so this is tables and inline styles only.
import type { PayloadRequest } from 'payload'
import { formatAdminURL } from 'payload/shared'

import { serverUrl } from './site'

const B = {
  orange: '#c83803',
  charcoal: '#434343',
  ink: '#1d1d1d',
  mute: '#5c5c5c',
  line: '#e6e2df',
  soft: '#f7f4f2',
  font: "Outfit, 'Segoe UI', Helvetica, Arial, sans-serif",
  // the real wordmark as a picture (mail clients don't load the Outfit font)
  wordmark: 'https://social.transparency.plus/transparency-plus-email-wordmark.png',
  address: '4564 Wolf Rd., Western Springs, IL 60558',
}

const esc = (s: unknown) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

export const resetPasswordSubject = () => 'Reset your Transparency Plus website password'

/** The link in the email: the editor's own "choose a new password" page. */
export const resetPasswordURL = (req: PayloadRequest | undefined, token: string) =>
  formatAdminURL({
    adminRoute: req?.payload.config.routes.admin || '/admin',
    path: `${req?.payload.config.admin.routes.reset || '/reset'}/${token}`,
    serverURL: serverUrl(),
  })

export function resetPasswordEmail({
  url,
  name,
  minutes = 60,
}: {
  url: string
  name?: string | null
  minutes?: number
}) {
  const subject = resetPasswordSubject()
  const site = serverUrl()
  const hello = name ? `Hi ${esc(name)},` : 'Hi,'
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="color-scheme" content="light only" />
<title>${esc(subject)}</title>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
</head>
<body style="margin:0;padding:0;background:${B.soft}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">Choose a new password for the website editor. The link works for ${minutes} minutes.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${B.soft}" style="background:${B.soft}">
  <tr>
    <td align="center" style="padding:32px 16px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid ${B.line}">
        <tr><td style="height:8px;line-height:8px;font-size:0;background:${B.orange}">&nbsp;</td></tr>
        <tr>
          <td style="padding:28px 36px 4px">
            <a href="${site}" target="_blank" style="text-decoration:none;font-family:${B.font};font-size:21px;line-height:32px;color:${B.mute}">
              <img src="${B.wordmark}" width="260" height="32" alt="Transparency Plus" style="display:inline-block;width:260px;height:32px;border:0;outline:none;vertical-align:top" /><span style="vertical-align:top">&nbsp;website</span>
            </a>
          </td>
        </tr>
        <tr>
          <td style="padding:22px 36px 4px;font-family:${B.font}">
            <h1 style="margin:0 0 10px;font-size:26px;line-height:1.25;font-weight:700;color:${B.ink}">Reset your password</h1>
            <p style="margin:0 0 14px;font-size:16px;line-height:1.6;color:${B.ink}">${hello}</p>
            <p style="margin:0 0 22px;font-size:16px;line-height:1.6;color:${B.ink}">Someone asked to reset the password for the website editor at ${esc(site.replace(/^https?:\/\//, ''))}. Click the button to choose a new one. The link works for ${minutes} minutes.</p>
            <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${B.orange}" style="border-radius:999px">
              <a href="${esc(url)}" target="_blank" style="display:inline-block;padding:14px 28px;font-family:${B.font};font-size:16px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:999px">Choose a new password</a>
            </td></tr></table>
            <p style="margin:22px 0 0;font-size:14px;line-height:1.6;color:${B.mute}">Button not working? Copy this link into your browser:<br /><a href="${esc(url)}" style="color:${B.mute};word-break:break-all">${esc(url)}</a></p>
            <p style="margin:14px 0 0;font-size:14px;line-height:1.6;color:${B.mute}">Didn’t ask for this? You can ignore this email. Your password stays the same.</p>
          </td>
        </tr>
        <tr>
          <td style="padding:28px 36px 32px;font-family:${B.font}">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr><td style="border-top:1px solid ${B.line};padding-top:20px;font-size:13px;line-height:1.6;color:${B.mute}">
                <strong style="color:${B.charcoal}">Transparency Plus</strong> &middot; Automation, websites, apps and AI agents for small businesses.<br />
                ${B.address}<br />
                <a href="https://transparency.plus" style="color:${B.mute}">transparency.plus</a>
              </td></tr>
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`
}
