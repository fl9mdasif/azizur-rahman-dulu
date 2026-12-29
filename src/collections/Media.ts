import path from 'path'
import { APIError, type CollectionConfig } from 'payload'
import { fileURLToPath } from 'url'

import { staff } from '../access'
import { contentHooks } from '../hooks/revalidate'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const MAX_BYTES = 15 * 1024 * 1024

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'File', plural: 'Files (photos and PDFs)' },
  admin: {
    group: 'Content',
    useAsTitle: 'filename',
    defaultColumns: ['filename', 'alt', 'visibility', 'updatedAt'],
    description: 'JPG, PNG, WebP, AVIF ও PDF, সর্বোচ্চ ১৫ MB। গোপন কাগজপত্র এখানে রাখবেন না।',
  },
  access: {
    admin: ({ req }) => Boolean(req.user),
    create: staff,
    // This rule also protects the file itself, not only its database record.
    read: ({ req }) => (req.user ? true : { visibility: { equals: 'public' } }),
    update: staff,
    delete: staff,
  },
  hooks: {
    ...contentHooks,
    beforeOperation: [
      ({ args, operation, req }) => {
        if ((operation === 'create' || operation === 'update') && req.file) {
          if (req.file.size > MAX_BYTES) throw new APIError('The file is larger than 15 MB.', 400)
        }
        return args
      },
    ],
  },
  upload: {
    staticDir: path.resolve(dirname, '../../media'),
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'application/pdf'],
    focalPoint: true,
    adminThumbnail: 'thumb',
    imageSizes: [
      { name: 'thumb', width: 320 },
      { name: 'medium', width: 900 },
      { name: 'og', width: 1200, height: 630 },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Description of the file',
      required: true,
      localized: true,
      admin: { description: 'ছবিতে বা PDF-এ কী আছে, এক লাইনে লিখুন।' },
    },
    {
      name: 'visibility',
      type: 'select',
      label: 'Who can open this file',
      required: true,
      index: true,
      options: [
        { label: 'Everyone (public website)', value: 'public' },
        { label: 'Staff only (not published yet)', value: 'private' },
      ],
      admin: {
        position: 'sidebar',
        description: 'অনুমোদনের আগে "Staff only" রাখুন। Site-এ দেখাতে "Everyone" করুন।',
      },
    },
  ],
}
