import config from '@payload-config'
import { existsSync, readFileSync } from 'fs'
import path from 'path'
import { type CollectionSlug, getPayload } from 'payload'
import { fileURLToPath } from 'url'

import { cases, courses, home, practiceAreas, pressItems, profile, publications, settings } from './data'

/**
 * Fills an empty database with the verified facts. Safe to run again:
 * anything that already exists is left alone, so staff edits are never overwritten.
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

const seedCollection = async (collection: CollectionSlug, docs: SeedDoc[]) => {
  let added = 0
  for (const { key, status = 'published', shared, bn, en } of docs) {
    const found = await payload.find({
      collection,
      where: { [key]: { equals: shared[key] } },
      draft: true,
      limit: 1,
      depth: 0,
    })
    if (found.totalDocs > 0) continue
    const draft = status === 'draft'
    const created = await payload.create({
      collection,
      locale: 'bn',
      draft,
      context,
      data: { ...shared, ...bn, _status: status } as never,
    })
    await payload.update({
      collection,
      id: created.id,
      locale: 'en',
      draft,
      context,
      data: { ...en, _status: status } as never,
    })
    added += 1
  }
  payload.logger.info(`${collection}: ${added} added, ${docs.length - added} already there`)
}

/** Array rows need the ids from the Bangla save, or the English save would replace them. */
const withRowIds = (en: Fields, saved: Fields): Fields =>
  Object.fromEntries(
    Object.entries(en).map(([name, value]) => {
      const rows = saved[name]
      if (!Array.isArray(value) || !Array.isArray(rows)) return [name, value]
      return [name, value.map((row, i) => ({ ...rows[i], ...row }))]
    }),
  )

const seedGlobal = async (
  slug: 'home-page' | 'profile' | 'site-settings',
  filledField: string,
  bn: Fields,
  en: Fields,
) => {
  const current = (await payload.findGlobal({ slug, locale: 'bn', depth: 0 })) as unknown as Fields
  if (current?.[filledField]) {
    payload.logger.info(`${slug}: already filled in`)
    return
  }
  const saved = await payload.updateGlobal({ slug, locale: 'bn', context, data: bn as never })
  await payload.updateGlobal({
    slug,
    locale: 'en',
    context,
    data: withRowIds(en, saved as unknown as Fields) as never,
  })
  payload.logger.info(`${slug}: filled in`)
}

await seedGlobal('site-settings', 'phone', settings.bn, settings.en)
await seedGlobal('profile', 'name', profile.bn, profile.en)
await seedGlobal('home-page', 'statement', home.bn, home.en)
await seedCollection('practice-areas', practiceAreas)
await seedCollection('cases', cases)
await seedCollection('press-items', pressItems)
await seedCollection('courses', courses)
await seedCollection('publications', publications)

// Unconfirmed matters live in a file that is not in git, because the repository may be public.
const privateFile = path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'private.json')
if (existsSync(privateFile)) {
  const extra = JSON.parse(readFileSync(privateFile, 'utf8')) as {
    cases: SeedDoc[]
    sourceUrls: Record<string, string>
  }
  await seedCollection('cases', extra.cases.map((doc) => ({ ...doc, status: 'draft' as const })))
  for (const [slug, internalSourceUrl] of Object.entries(extra.sourceUrls)) {
    const { docs } = await payload.find({ collection: 'cases', where: { slug: { equals: slug } }, limit: 1, depth: 0 })
    if (docs[0] && !docs[0].internalSourceUrl) {
      await payload.update({ collection: 'cases', id: docs[0].id, context, data: { internalSourceUrl } })
    }
  }
} else {
  payload.logger.info('src/seed/private.json not found, so no draft cases were added')
}

process.exit(0)
