import type { CollectionConfig } from 'payload'

import { adminField, admins, isAdminUser } from '../access'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Staff user', plural: 'Staff users' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'role'],
    group: 'Administration',
    hidden: ({ user }) => !isAdminUser(user as never),
  },
  auth: { maxLoginAttempts: 5, lockTime: 15 * 60 * 1000, tokenExpiration: 8 * 60 * 60 },
  access: {
    admin: ({ req }) => Boolean(req.user),
    create: admins,
    read: ({ req }) =>
      isAdminUser(req.user) || (req.user ? { id: { equals: req.user.id } } : false),
    update: ({ req }) =>
      isAdminUser(req.user) || (req.user ? { id: { equals: req.user.id } } : false),
    delete: admins,
    unlock: admins,
  },
  hooks: {
    beforeChange: [
      async ({ data, operation, req }) => {
        if (operation !== 'create') return data
        // The first account is made in the browser and must be able to manage the site.
        const { totalDocs } = await req.payload.count({ collection: 'users', req })
        return totalDocs === 0 ? { ...data, role: 'admin' } : data
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      saveToJWT: true,
      options: [
        { label: 'Admin (everything)', value: 'admin' },
        { label: 'Editor (content only)', value: 'editor' },
      ],
      access: { create: adminField, update: adminField },
      admin: { description: 'Editor শুধু content বদলাতে পারেন, user বা settings নয়।' },
    },
  ],
}
