import type { Field, GlobalConfig } from 'payload'

import { adminField, admins, anyone, isAdminUser, staff, staffOrPublished } from '../access'
import { validateUrl } from '../fields/url'
import { revalidateGlobal } from '../hooks/revalidate'

const hooks = { afterChange: [revalidateGlobal] }

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: {
    group: 'Administration',
    hidden: ({ user }) => !isAdminUser(user as never),
    description: 'খালি ঘর site-এ দেখাবে না।',
  },
  access: { read: anyone, readVersions: admins, update: admins },
  hooks,
  fields: [
    {
      name: 'phone',
      type: 'text',
      validate: (v: unknown) =>
        !v || /^(\+?88)?01[3-9]\d{8}$/.test(String(v)) || 'Use a number like 01712345678.',
    },
    { name: 'whatsapp', type: 'text', label: 'WhatsApp number', admin: { description: 'Country code সহ, যেমন 8801712345678।' } },
    { name: 'email', type: 'email' },
    { name: 'address', type: 'textarea', label: 'Chamber address', localized: true },
    { name: 'officeHours', type: 'textarea', localized: true },
    {
      name: 'socialLinks',
      type: 'array',
      fields: [
        {
          name: 'platform',
          type: 'select',
          required: true,
          options: ['Facebook', 'YouTube', 'LinkedIn', 'X', 'Instagram'].map((p) => ({ label: p, value: p })),
        },
        { name: 'url', type: 'text', required: true, validate: (v: unknown) => (v ? validateUrl(v) : 'A link is required.') },
      ],
    },
    {
      name: 'seo',
      type: 'group',
      label: 'Search engine defaults',
      fields: [
        { name: 'title', type: 'text', localized: true },
        { name: 'description', type: 'textarea', localized: true, maxLength: 200 },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'allowIndexing',
      type: 'checkbox',
      label: 'Allow Google and other search engines',
      defaultValue: false,
      admin: { description: 'সব লেখা অনুমোদনের পরেই চালু করুন।' },
    },
    {
      name: 'notificationEmail',
      type: 'email',
      label: 'Send new consultation requests to',
      access: { read: adminField },
    },
  ],
}

export const Profile: GlobalConfig = {
  slug: 'profile',
  admin: { group: 'Pages' },
  access: { read: staffOrPublished, readVersions: staff, update: staff },
  versions: { drafts: true, max: 25 },
  hooks,
  fields: [
    { name: 'name', type: 'text', required: true, localized: true },
    { name: 'designation', type: 'text', required: true, localized: true },
    { name: 'portrait', type: 'upload', relationTo: 'media', admin: { description: 'শুধু অনুমোদিত ছবি দিন।' } },
    { name: 'biography', type: 'richText', localized: true },
    {
      name: 'education',
      type: 'array',
      fields: [
        { name: 'degree', type: 'text', required: true, localized: true },
        { name: 'institution', type: 'text', required: true, localized: true },
        { name: 'year', type: 'text' },
      ],
    },
    {
      name: 'career',
      type: 'array',
      label: 'Career path',
      fields: [
        { name: 'position', type: 'text', required: true, localized: true },
        { name: 'description', type: 'textarea', localized: true },
        { name: 'period', type: 'text', localized: true, admin: { description: 'নিশ্চিত না হলে খালি রাখুন।' } },
      ],
    },
    {
      name: 'milestones',
      type: 'array',
      label: 'Milestones',
      labels: { singular: 'Milestone', plural: 'Milestones' },
      admin: { description: 'সাল ধরে সাজানো ঘটনা। শুধু যাচাই করা তথ্য দিন।' },
      fields: [
        { name: 'period', type: 'text', label: 'Year', required: true, localized: true },
        { name: 'event', type: 'text', required: true, localized: true },
      ],
    },
    { name: 'teaching', type: 'textarea', localized: true },
    { name: 'cv', type: 'upload', relationTo: 'media', label: 'CV (PDF)', filterOptions: { mimeType: { equals: 'application/pdf' } } },
  ],
}

export const LegalPages: GlobalConfig = {
  slug: 'legal-pages',
  label: 'Privacy and disclaimer',
  admin: { group: 'Pages' },
  access: { read: anyone, readVersions: staff, update: staff },
  versions: { max: 25 },
  hooks,
  fields: [
    { name: 'privacy', type: 'richText', label: 'Privacy policy', localized: true },
    { name: 'disclaimer', type: 'richText', localized: true },
  ],
}

const position = (name: string, label: string): Field => ({
  name,
  type: 'group',
  label,
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    { name: 'body', type: 'textarea', required: true, localized: true, maxLength: 500 },
  ],
})

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Home page',
  admin: { group: 'Pages' },
  access: { read: anyone, readVersions: staff, update: staff },
  versions: { max: 25 },
  hooks,
  fields: [
    { name: 'statement', type: 'textarea', label: 'Opening sentence', required: true, localized: true, maxLength: 220 },
    position('bench', 'Courtroom: the bench'),
    position('prosecution', 'Courtroom: prosecution table'),
    position('defence', 'Courtroom: defence table'),
  ],
}
