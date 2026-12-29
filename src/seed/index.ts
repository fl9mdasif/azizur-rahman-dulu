import config from '@payload-config'
import { existsSync, readFileSync } from 'fs'
import path from 'path'
import { type CollectionSlug, getPayload } from 'payload'
import { fileURLToPath } from 'url'

import {
  cases,
  categories,
  courses,
  faqs,
  home,
  legal,
  practiceAreas,
  pressItems,
  profile,
  publications,
  settings,
} from './data'

/**
 * Puts the verified facts into the database. Safe to run again: it adds missing
 * documents and fills empty fields, and never changes anything staff have written.
 */
type Fields = Record<string, unknown>
export type SeedDoc = {
  /** Field that identifies the document on later runs. */
  key: string
  status?: 'draft' | 'published'
  shared: Fields
  bn: Fields
  en: Fields
}

const payload = await getPayload({ config })
const context = { disableRevalidate: true }
const languages = ['bn', 'en'] as const

const isEmpty = (value: unknown) =>
  value === undefined || value === null || value === '' || (Array.isArray(value) && value.length === 0)
const isPlainObject = (value: unknown): value is Fields =>
  typeof value === 'object' && value !== null && !Array.isArray(value) && !('root' in value)

/** The current value with only its empty parts filled in from `wanted`. */
const fill = (current: unknown, wanted: unknown): unknown => {
  if (isEmpty(current)) return wanted
  if (Array.isArray(current) && Array.isArray(wanted) && current.length === wanted.length) {
    return current.map((row, i) => (isPlainObject(row) ? fill(row, wanted[i]) : row))
  }
  if (isPlainObject(current) && isPlainObject(wanted)) {
    const filled: Fields = { ...current }
    for (const [name, value] of Object.entries(wanted)) filled[name] = fill(current[name], value)
    return filled
  }
  return current
}

/** The fields that need saving, or nothing when the document is already complete. */
const missingFields = (current: Fields, wanted: Fields): Fields | null => {
  const changes = Object.entries(wanted).flatMap(([name, value]) => {
    const filled = fill(current[name], value)
    return JSON.stringify(filled) === JSON.stringify(current[name]) ? [] : [[name, filled]]
  })
  return changes.length ? Object.fromEntries(changes) : null
}

const seedCollection = async (collection: CollectionSlug, docs: SeedDoc[]) => {
  let added = 0
  let filled = 0
  for (const { key, status = 'published', shared, bn, en } of docs) {
    const text = { bn, en }
    const draft = status === 'draft'
    const found = await payload.find({
      collection,
      where: { [key]: { equals: shared[key] ?? bn[key] } },
      locale: 'bn',
      draft: true,
      limit: 1,
      depth: 0,
    })
    let id = found.docs[0]?.id
    if (!id) {
      const created = await payload.create({
        collection,
        locale: 'bn',
        draft,
        context,
        data: { ...shared, ...bn, _status: status } as never,
      })
      id = created.id
      added += 1
    }
    for (const locale of languages) {
      const current = (await payload.findByID({
        collection,
        id,
        locale,
        fallbackLocale: false,
        draft: true,
        depth: 0,
      })) as unknown as Fields
      const data = missingFields(current, { ...shared, ...text[locale] })
      if (!data) continue
      const keepDraft = '_status' in current ? current._status === 'draft' : false
      await payload.update({ collection, id, locale, draft: keepDraft, context, data: data as never })
      if (found.docs[0]) filled += 1
    }
  }
  payload.logger.info(`${collection}: ${added} added, ${filled} updates to empty fields`)
}

const seedGlobal = async (
  slug: 'home-page' | 'legal-pages' | 'profile' | 'site-settings',
  text: { bn: Fields; en: Fields },
) => {
  let filled = 0
  for (const locale of languages) {
    const current = (await payload.findGlobal({
      slug,
      locale,
      fallbackLocale: false,
      depth: 0,
    })) as unknown as Fields
    const data = missingFields(current, text[locale])
    if (!data) continue
    await payload.updateGlobal({ slug, locale, context, data: data as never })
    filled += 1
  }
  payload.logger.info(`${slug}: ${filled ? 'filled in' : 'already complete'}`)
}

/** Cases name their practice areas by slug. The database needs ids. */
const withAreaIds = async (docs: SeedDoc[]): Promise<SeedDoc[]> => {
  const { docs: areas } = await payload.find({ collection: 'practice-areas', limit: 0, depth: 0, draft: true })
  const ids = new Map(areas.map((area) => [area.slug, area.id]))
  return docs.map((doc) => {
    const slugs = (doc.shared.practiceAreas ?? []) as string[]
    return { ...doc, shared: { ...doc.shared, practiceAreas: slugs.flatMap((slug) => ids.get(slug) ?? []) } }
  })
}

await seedGlobal('site-settings', settings)
await seedGlobal('profile', profile)
await seedGlobal('home-page', home)
await seedGlobal('legal-pages', legal)
await seedCollection('practice-areas', practiceAreas)
await seedCollection('cases', await withAreaIds(cases))
await seedCollection('press-items', pressItems)
await seedCollection('courses', courses)
await seedCollection('publications', publications)
await seedCollection('categories', categories)
await seedCollection('faqs', faqs)

// Unconfirmed facts live in a file that is not in git, because the repository is public.
const privateFile = path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'private.json')
if (existsSync(privateFile)) {
  const extra = JSON.parse(readFileSync(privateFile, 'utf8')) as {
    cases: SeedDoc[]
    publications: SeedDoc[]
    sourceUrls: Record<string, string>
  }
  const asDraft = (doc: SeedDoc): SeedDoc => ({ ...doc, status: 'draft' })
  await seedCollection('cases', extra.cases.map(asDraft))
  await seedCollection('publications', extra.publications.map(asDraft))
  for (const [slug, internalSourceUrl] of Object.entries(extra.sourceUrls)) {
    const { docs } = await payload.find({ collection: 'cases', where: { slug: { equals: slug } }, limit: 1, depth: 0 })
    if (docs[0] && !docs[0].internalSourceUrl) {
      await payload.update({ collection: 'cases', id: docs[0].id, context, data: { internalSourceUrl } })
    }
  }
} else {
  payload.logger.info('src/seed/private.json not found, so no unconfirmed drafts were added')
}

process.exit(0)
