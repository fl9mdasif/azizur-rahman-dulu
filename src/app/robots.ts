import type { MetadataRoute } from 'next'

import { siteUrl } from '@/lib/site'

/**
 * Pages stay crawlable even while indexing is off: a crawler has to open a page to see its noindex tag.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: ['/', '/api/media/file/'], disallow: ['/admin', '/api/'] },
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
