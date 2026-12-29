import type { MetadataRoute } from 'next'

/** Lets visitors add the site to a phone home screen, where it opens without browser bars. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'আজিজুর রহমান দুলু, অ্যাডভোকেট',
    short_name: 'আজিজুর দুলু',
    lang: 'bn',
    start_url: '/bn',
    scope: '/',
    display: 'standalone',
    background_color: '#edf1ec',
    theme_color: '#0f3b30',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
