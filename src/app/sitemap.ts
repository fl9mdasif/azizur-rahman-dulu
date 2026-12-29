import type { MetadataRoute } from 'next'

import { getCases, getPosts, getPracticeAreas, getSections } from '@/lib/content'
import { locales } from '@/lib/i18n'
import { siteUrl } from '@/lib/site'

// Read on request, so a newly published page is listed at once.
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [sections, areas, cases, posts] = await Promise.all([
    getSections(),
    getPracticeAreas('bn'),
    getCases('bn'),
    getPosts('bn'),
  ])
  const pages: { path: string; updated?: string }[] = [
    { path: '' },
    ...sections.map((section) => ({ path: `/${section}` })),
    ...areas.map((item) => ({ path: `/practice/${item.slug}`, updated: item.updatedAt })),
    ...cases.map((item) => ({ path: `/cases/${item.slug}`, updated: item.updatedAt })),
    ...posts.map((item) => ({ path: `/journal/${item.slug}`, updated: item.updatedAt })),
    { path: '/privacy' },
    { path: '/disclaimer' },
  ]
  return pages.flatMap(({ path, updated }) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified: updated,
      alternates: {
        languages: Object.fromEntries(locales.map((other) => [other, `${siteUrl}/${other}${path}`])),
      },
    })),
  )
}
