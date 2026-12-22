import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

import { legacy } from './legacy-redirects'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // protective headers on every page (the editor's Live Preview frames the site from the same address: allowed)
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
        ],
      },
    ]
  },
  async redirects() {
    return [
      // early placeholder machine pages
      { source: '/machines/winder', destination: '/machines#winders', permanent: true },
      { source: '/machines/coreless-winder', destination: '/machines/coreless-winder-825', permanent: true },
      { source: '/machines/bag-machine', destination: '/machines/bag-machine-1801', permanent: true },
      { source: '/machines/separator', destination: '/machines/bag-separator', permanent: true },
      // the old convertingsystems.com addresses
      ...legacy.map(([source, destination]) => ({ source, destination, statusCode: 301 as const })),
    ]
  },
  images: {
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
    ],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
