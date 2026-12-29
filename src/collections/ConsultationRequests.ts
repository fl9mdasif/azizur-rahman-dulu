import type { CollectionConfig } from 'payload'

import { admins, staff } from '../access'

export const matterTypes = [
  { label: 'Criminal trial', value: 'criminal-trial' },
  { label: 'Criminal appeal', value: 'criminal-appeal' },
  { label: 'Writ petition', value: 'writ' },
  { label: 'Tribunal matter', value: 'tribunal' },
  { label: 'Digital evidence', value: 'digital-evidence' },
  { label: 'Other', value: 'other' },
]

export const ConsultationRequests: CollectionConfig = {
  slug: 'consultation-requests',
  labels: { singular: 'Consultation request', plural: 'Consultation requests' },
  admin: {
    group: 'Requests',
    useAsTitle: 'name',
    defaultColumns: ['name', 'phone', 'matterType', 'urgent', 'status', 'createdAt'],
    description: 'Website থেকে আসা অনুরোধ। যোগাযোগের পরে status বদলে দিন।',
  },
  defaultSort: '-createdAt',
  // The public form saves through the server only, so the API stays closed to visitors.
  access: {
    admin: ({ req }) => Boolean(req.user),
    create: staff,
    read: staff,
    update: staff,
    delete: admins,
  },
  fields: [
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      index: true,
      options: [
        { label: 'New', value: 'new' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Scheduled', value: 'scheduled' },
        { label: 'Closed', value: 'closed' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'urgent', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    { name: 'name', type: 'text', required: true, maxLength: 120 },
    { name: 'phone', type: 'text', required: true, maxLength: 20 },
    { name: 'email', type: 'email' },
    { name: 'matterType', type: 'select', label: 'Matter type', required: true, options: matterTypes },
    { name: 'preferredDate', type: 'date', admin: { date: { pickerAppearance: 'dayOnly' } } },
    { name: 'preferredTime', type: 'text', maxLength: 40 },
    { name: 'message', type: 'textarea', maxLength: 1000 },
    { name: 'consent', type: 'checkbox', label: 'Agreed to be contacted', required: true },
    {
      name: 'locale',
      type: 'select',
      label: 'Language used',
      options: [
        { label: 'Bangla', value: 'bn' },
        { label: 'English', value: 'en' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      // A keyed hash of the sender's address, used only to limit repeated requests.
      name: 'senderHash',
      type: 'text',
      index: true,
      access: { read: () => false, update: () => false },
      admin: { hidden: true },
    },
    { name: 'staffNotes', type: 'textarea', label: 'Staff notes' },
  ],
}
