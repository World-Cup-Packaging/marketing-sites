// The editor's sign-in page and corner show CSI's own logo and name, not a product name.
import React from 'react'

export function Logo() {
  return (
    <>
      <img className="csi-logo-on-light" src="/brand/csi-logo.svg" alt="Converting Systems Inc." style={{ height: 80, width: 'auto' }} />
      <img className="csi-logo-on-dark" src="/brand/csi-logo-dark.svg" alt="Converting Systems Inc." style={{ height: 80, width: 'auto' }} />
    </>
  )
}

export function Icon() {
  return <img src="/brand/csi-icon.svg" alt="Converting Systems Inc." style={{ height: 28, width: 'auto' }} />
}
