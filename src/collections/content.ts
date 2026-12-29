import type { CollectionConfig, Field } from 'payload'

import { adminField, anyone, contentAccess, staff } from '../access'
import { slugField } from '../fields/slug'
import { validateUrl } from '../fields/url'
import { contentHooks } from '../hooks/revalidate'

const drafts = { drafts: true, maxPerDoc: 25 } as const

const orderField: Field = {
  name: 'order',
  type: 'number',
  defaultValue: 100,
  admin: { position: 'sidebar', description: 'ছোট সংখ্যা আগে দেখাবে।' },
}

const title = (label = 'Title'): Field => ({
  name: 'title',
  type: 'text',
  label,
  required: true,
  localized: true,
})

const base = (
  slug: string,
  singular: string,
  plural: string,
  description: string,
  columns: string[],
  useAsTitle = 'title',
): Pick<CollectionConfig, 'slug' | 'labels' | 'admin' | 'access' | 'hooks' | 'versions'> => ({
  slug,
  labels: { singular, plural },
  admin: { group: 'Content', useAsTitle, defaultColumns: columns, description },
  access: contentAccess,
  hooks: contentHooks,
  versions: drafts,
})

export const PracticeAreas: CollectionConfig = {
  ...base('practice-areas', 'Practice area', 'Practice areas', 'কোন ধরনের মামলায় কাজ করেন।', [
    'title',
    'order',
    '_status',
  ]),
  defaultSort: 'order',
  fields: [
    title(),
    slugField('area'),
    orderField,
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      localized: true,
      maxLength: 300,
      admin: { description: 'এক বা দুই বাক্যে। কোনো ফলাফলের নিশ্চয়তা দেবেন না।' },
    },
    {
      name: 'scope',
      type: 'array',
      label: 'What this work involves',
      labels: { singular: 'Point', plural: 'Points' },
      fields: [{ name: 'text', type: 'text', required: true, localized: true }],
    },
    { name: 'body', type: 'richText', label: 'Full text', localized: true },
  ],
}

export const Cases: CollectionConfig = {
  ...base(
    'cases',
    'Case',
    'Cases',
    'নিরপেক্ষ ভাষায় লিখুন। মক্কেল, আসামি বা ভুক্তভোগী শিশুর নাম লিখবেন না।',
    ['title', 'role', 'kind', 'date', '_status'],
  ),
  defaultSort: 'order',
  fields: [
    title('Matter name'),
    slugField('case'),
    orderField,
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Show on the home page',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    { name: 'summary', type: 'textarea', localized: true, maxLength: 700 },
    { name: 'court', type: 'text', required: true, localized: true },
    {
      type: 'row',
      fields: [
        {
          name: 'role',
          type: 'select',
          label: 'He appeared for',
          required: true,
          options: [
            { label: 'Prosecution (the State)', value: 'prosecution' },
            { label: 'Defence', value: 'defence' },
            { label: 'Petitioner', value: 'petitioner' },
            { label: 'Complainant', value: 'complainant' },
          ],
        },
        {
          name: 'kind',
          type: 'select',
          label: 'Type',
          required: true,
          defaultValue: 'notable',
          options: [
            { label: 'Notable matter', value: 'notable' },
            { label: 'Reported in a law report', value: 'reported' },
          ],
        },
      ],
    },
    {
      name: 'roleDetail',
      type: 'text',
      label: 'His role in words',
      localized: true,
      admin: { description: 'যেমন: বিশেষ পাবলিক প্রসিকিউটর।' },
    },
    {
      name: 'stage',
      type: 'text',
      localized: true,
      admin: { description: 'যেমন: আপিল বিচারাধীন। অবস্থা বদলালে এখানে update করুন।' },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'date',
          type: 'date',
          admin: { date: { pickerAppearance: 'dayOnly' }, description: 'রায় বা সর্বশেষ খবরের তারিখ।' },
        },
        { name: 'citation', type: 'text', admin: { description: 'যেমন: 34 BLT (HCD) 102' } },
      ],
    },
    {
      name: 'timeline',
      type: 'array',
      label: 'Dates in this case',
      labels: { singular: 'Date', plural: 'Dates' },
      admin: { description: 'শুধু প্রকাশিত তথ্য, নিরপেক্ষ ভাষায়। কারও নাম লিখবেন না।' },
      fields: [
        { name: 'date', type: 'date', required: true, admin: { date: { pickerAppearance: 'dayOnly' } } },
        { name: 'event', type: 'text', required: true, localized: true },
      ],
    },
    {
      name: 'practiceAreas',
      type: 'relationship',
      relationTo: 'practice-areas',
      hasMany: true,
      label: 'Practice areas',
      admin: { description: 'এই মামলা কোন কোন কাজের ক্ষেত্রের পাতায় দেখাবে।' },
    },
    { name: 'sourceName', type: 'text', label: 'Source name (shown to the public)' },
    {
      name: 'judgment',
      type: 'upload',
      relationTo: 'media',
      label: 'Judgment PDF',
      filterOptions: { mimeType: { equals: 'application/pdf' } },
      admin: { description: 'PDF-এ কারও নাম প্রকাশ হচ্ছে কি না আগে দেখে নিন।' },
    },
    {
      name: 'internalSourceUrl',
      type: 'text',
      label: 'Source link (admins only, never public)',
      validate: validateUrl,
      access: { create: adminField, read: adminField, update: adminField },
    },
    {
      name: 'internalNotes',
      type: 'textarea',
      label: 'Internal notes (staff only, never public)',
      access: { read: ({ req }) => Boolean(req.user) },
    },
  ],
}

export const PressItems: CollectionConfig = {
  ...base(
    'press-items',
    'Press item',
    'Press coverage',
    'Link বা শিরোনামে ভুক্তভোগী শিশুর নাম থাকলে সেই খবর যোগ করবেন না।',
    ['title', 'outlet', 'date', '_status'],
  ),
  defaultSort: '-date',
  fields: [
    title('Neutral title'),
    { name: 'outlet', type: 'text', label: 'Newspaper or channel', required: true, localized: true },
    { name: 'date', type: 'date', required: true, admin: { date: { pickerAppearance: 'dayOnly' } } },
    { name: 'url', type: 'text', label: 'Link', required: true, validate: (v: unknown) => (v ? validateUrl(v) : 'A link is required.') },
  ],
}

export const Videos: CollectionConfig = {
  ...base('videos', 'Video', 'Videos', 'YouTube বা Facebook video-র link।', ['title', 'date', '_status']),
  defaultSort: '-date',
  fields: [
    title(),
    { name: 'url', type: 'text', label: 'Video link', required: true, validate: (v: unknown) => (v ? validateUrl(v) : 'A link is required.') },
    { name: 'date', type: 'date', admin: { date: { pickerAppearance: 'dayOnly' } } },
    { name: 'thumbnail', type: 'upload', relationTo: 'media' },
  ],
}

export const Publications: CollectionConfig = {
  ...base('publications', 'Publication', 'Publications', 'বই, প্রবন্ধ ও PDF।', ['title', 'kind', 'year', '_status']),
  defaultSort: '-year',
  fields: [
    title(),
    {
      name: 'kind',
      type: 'select',
      label: 'Type',
      required: true,
      options: [
        { label: 'Book', value: 'book' },
        { label: 'Article', value: 'article' },
        { label: 'Other document', value: 'document' },
      ],
    },
    { name: 'publisher', type: 'text', localized: true },
    { name: 'year', type: 'number', min: 1950, max: 2100 },
    { name: 'summary', type: 'textarea', localized: true },
    { name: 'url', type: 'text', label: 'Link', validate: validateUrl },
    { name: 'file', type: 'upload', relationTo: 'media', label: 'PDF' },
  ],
}

export const Courses: CollectionConfig = {
  ...base('courses', 'Course', 'Training courses', 'তিনি যেসব course পড়ান।', ['title', 'provider', '_status']),
  defaultSort: 'order',
  fields: [
    title(),
    orderField,
    { name: 'provider', type: 'text', required: true, localized: true },
    { name: 'summary', type: 'textarea', localized: true },
    { name: 'url', type: 'text', label: 'Link to the provider', validate: validateUrl },
  ],
}

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: { singular: 'Journal category', plural: 'Journal categories' },
  admin: { group: 'Content', useAsTitle: 'title', defaultColumns: ['title', 'slug'] },
  access: {
    admin: ({ req }) => Boolean(req.user),
    create: staff,
    read: anyone,
    update: staff,
    delete: staff,
  },
  hooks: contentHooks,
  fields: [title('Name'), slugField('category')],
}

export const Posts: CollectionConfig = {
  ...base('posts', 'Journal article', 'Journal', 'Publish করার আগে তাঁর অনুমোদন নিন।', [
    'title',
    'category',
    'publishedAt',
    '_status',
  ]),
  defaultSort: '-publishedAt',
  fields: [
    title(),
    slugField('article'),
    { name: 'excerpt', type: 'textarea', label: 'Short summary', localized: true, maxLength: 300 },
    { name: 'body', type: 'richText', required: true, localized: true },
    { name: 'category', type: 'relationship', relationTo: 'categories', admin: { position: 'sidebar' } },
    { name: 'cover', type: 'upload', relationTo: 'media', admin: { position: 'sidebar' } },
    {
      name: 'publishedAt',
      type: 'date',
      label: 'Date shown on the article',
      defaultValue: () => new Date().toISOString(),
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly' } },
    },
  ],
}

export const FAQs: CollectionConfig = {
  ...base(
    'faqs',
    'Question',
    'FAQ',
    'Publish করার আগে তাঁর অনুমোদন নিন।',
    ['question', 'order', '_status'],
    'question',
  ),
  defaultSort: 'order',
  fields: [
    { name: 'question', type: 'text', required: true, localized: true },
    { name: 'answer', type: 'textarea', required: true, localized: true },
    orderField,
  ],
}

export const TeamMembers: CollectionConfig = {
  ...base(
    'team-members',
    'Team member',
    'Team',
    'নাম ও ছবি দেওয়ার আগে সেই ব্যক্তির সম্মতি নিন।',
    ['name', 'designation', '_status'],
    'name',
  ),
  defaultSort: 'order',
  fields: [
    { name: 'name', type: 'text', required: true, localized: true },
    { name: 'designation', type: 'text', localized: true },
    { name: 'bio', type: 'textarea', localized: true },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    orderField,
  ],
}
