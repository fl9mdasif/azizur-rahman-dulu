import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
  {
    key: 'Content-Security-Policy',
    value: "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'",
  },
]

/** Addresses of the previous website, so old links and search results keep working. */
const oldPaths: Record<string, string> = {
  '/about': '/profile',
  '/team': '/profile',
  '/team/details/:id': '/profile',
  '/services': '/practice',
  '/service/details/:id': '/practice',
  '/reported-case': '/cases',
  '/project': '/cases',
  '/project/details/:id': '/cases',
  '/blogs': '/journal',
  '/gallery': '/media',
  '/faq': '/faq',
  '/contact': '/contact',
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  headers: async () => [{ source: '/:path*', headers: securityHeaders }],
  // The badge would cover the first tab of the phone menu. Errors are still shown.
  devIndicators: false,
  redirects: async () => [
    // Bangla is the default language. Temporary, so the choice can change later.
    { source: '/', destination: '/bn', permanent: false },
    ...Object.entries(oldPaths).map(([source, target]) => ({
      source,
      destination: `/bn${target}`,
      permanent: true,
    })),
  ],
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
