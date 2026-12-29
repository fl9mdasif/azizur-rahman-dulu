import config from '@payload-config'
import { type CollectionSlug, getPayload, type Where } from 'payload'
import { cache } from 'react'

import type { Locale } from './i18n'

/**
 * Every public read goes through this file with `overrideAccess: false` and no user,
 * so pages get exactly what a logged-out visitor may see and drafts cannot leak.
 */
const visitor = { overrideAccess: false } as const

const list = async <T extends CollectionSlug>(
  collection: T,
  locale: Locale,
  { where, limit = 0, sort, depth = 1 }: { where?: Where; limit?: number; sort?: string; depth?: number } = {},
) => {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection,
    locale,
    where,
    limit,
    sort,
    depth,
    pagination: false,
    ...visitor,
  })
  return docs
}

export const getSettings = cache(async (locale: Locale) => {
  const payload = await getPayload({ config })
  return payload.findGlobal({ slug: 'site-settings', locale, depth: 1, ...visitor })
})

export const getProfile = cache(async (locale: Locale) => {
  const payload = await getPayload({ config })
  return payload.findGlobal({ slug: 'profile', locale, depth: 1, ...visitor })
})

export const getLegalPages = cache(async (locale: Locale) => {
  const payload = await getPayload({ config })
  return payload.findGlobal({ slug: 'legal-pages', locale, depth: 0, ...visitor })
})

export const getPracticeAreas = cache((locale: Locale) => list('practice-areas', locale, { sort: 'order' }))
export const getCases = cache((locale: Locale) => list('cases', locale, { sort: 'order' }))
export const getPress = cache((locale: Locale) => list('press-items', locale, { sort: '-date' }))
export const getVideos = cache((locale: Locale) => list('videos', locale, { sort: '-date' }))
export const getPublications = cache((locale: Locale) => list('publications', locale, { sort: '-year' }))
export const getCourses = cache((locale: Locale) => list('courses', locale, { sort: 'order' }))
export const getPosts = cache((locale: Locale) => list('posts', locale, { sort: '-publishedAt' }))
export const getFaqs = cache((locale: Locale) => list('faqs', locale, { sort: 'order' }))
export const getTeam = cache((locale: Locale) => list('team-members', locale, { sort: 'order' }))

export const getHome = cache(async (locale: Locale) => {
  const payload = await getPayload({ config })
  const [home, areas, cases, press, courses, publications] = await Promise.all([
    payload.findGlobal({ slug: 'home-page', locale, depth: 0, ...visitor }),
    getPracticeAreas(locale),
    getCases(locale),
    getPress(locale),
    getCourses(locale),
    getPublications(locale),
  ])
  return {
    home,
    areas,
    cases: cases.filter((item) => item.featured).slice(0, 4),
    press: press.slice(0, 4),
    courses: courses.slice(0, 4),
    publications: publications.slice(0, 3),
  }
})

export type Section =
  | 'profile'
  | 'practice'
  | 'cases'
  | 'media'
  | 'publications'
  | 'training'
  | 'journal'
  | 'faq'
  | 'contact'

/** Sections that have something published, in menu order. Empty ones stay out of the menus. */
export const getSections = cache(async (): Promise<Section[]> => {
  const payload = await getPayload({ config })
  const has = async (...collections: CollectionSlug[]) => {
    const counts = await Promise.all(
      collections.map((collection) => payload.count({ collection, ...visitor })),
    )
    return counts.some(({ totalDocs }) => totalDocs > 0)
  }
  const checks: [Section, Promise<boolean>][] = [
    ['profile', getProfile('bn').then((profile) => Boolean(profile?.name))],
    ['practice', has('practice-areas')],
    ['cases', has('cases')],
    ['media', has('press-items', 'videos')],
    ['publications', has('publications')],
    ['training', has('courses')],
    ['journal', has('posts')],
    ['faq', has('faqs')],
    ['contact', Promise.resolve(true)],
  ]
  const shown = await Promise.all(checks.map(([, check]) => check))
  return checks.filter((_, i) => shown[i]).map(([section]) => section)
})
