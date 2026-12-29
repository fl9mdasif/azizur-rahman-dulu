import type { Access, CollectionConfig, FieldAccess } from 'payload'

type MaybeUser = { role?: string | null; collection?: string } | null | undefined

export const isAdminUser = (user: MaybeUser): boolean => user?.role === 'admin'

export const admins: Access = ({ req }) => isAdminUser(req.user)
export const staff: Access = ({ req }) => Boolean(req.user)
export const anyone: Access = () => true

export const adminField: FieldAccess = ({ req }) => isAdminUser(req.user)

/** Staff can read everything. The public can read published documents only. */
export const staffOrPublished: Access = ({ req }) =>
  req.user ? true : { _status: { equals: 'published' } }

/** Access for content collections that use drafts. */
export const contentAccess: CollectionConfig['access'] = {
  admin: ({ req }) => Boolean(req.user),
  create: staff,
  read: staffOrPublished,
  readVersions: staff,
  update: staff,
  delete: staff,
}
