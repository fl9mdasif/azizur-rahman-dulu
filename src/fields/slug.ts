import type { Field } from 'payload'

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export const toSlug = (value: string): string =>
  value
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/, '')

/** One Latin slug shared by both languages, so the language switcher can keep the page. */
export const slugField = (prefix: string): Field => ({
  name: 'slug',
  type: 'text',
  required: true,
  unique: true,
  index: true,
  label: 'Web address (slug)',
  admin: {
    position: 'sidebar',
    description:
      'Page-এর link-এর শেষ অংশ। ছোট হাতের English অক্ষর, সংখ্যা ও hyphen দিন। Publish করার পরে বদলাবেন না।',
  },
  hooks: {
    beforeValidate: [
      ({ value, data, originalDoc }) => {
        const given = typeof value === 'string' ? toSlug(value) : ''
        if (given) return given
        if (originalDoc?.slug) return originalDoc.slug
        const title = data?.title ?? data?.name ?? data?.question
        const fromTitle = typeof title === 'string' ? toSlug(title) : ''
        // A Bangla title leaves nothing usable, so fall back to a short unique value.
        return fromTitle.length > 3 ? fromTitle : `${prefix}-${Date.now().toString(36)}`
      },
    ],
  },
  validate: (value: unknown) =>
    (typeof value === 'string' && SLUG.test(value)) ||
    'Use lowercase English letters, numbers and hyphens only.',
})
