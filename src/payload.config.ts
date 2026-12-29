import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { ConsultationRequests } from './collections/ConsultationRequests'
import {
  Cases,
  Categories,
  Courses,
  FAQs,
  Posts,
  PracticeAreas,
  PressItems,
  Publications,
  TeamMembers,
  Videos,
} from './collections/content'
import { Media } from './collections/Media'
import { Users } from './collections/Users'
import { HomePage, LegalPages, Profile, SiteSettings } from './globals'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const env = process.env

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' | Azizur Rahman Dulu' },
  },
  collections: [
    ConsultationRequests,
    Cases,
    PracticeAreas,
    PressItems,
    Videos,
    Publications,
    Courses,
    Posts,
    Categories,
    FAQs,
    TeamMembers,
    Media,
    Users,
  ],
  globals: [HomePage, Profile, LegalPages, SiteSettings],
  localization: {
    locales: [
      { code: 'bn', label: 'বাংলা' },
      { code: 'en', label: 'English' },
    ],
    defaultLocale: 'bn',
    fallback: true,
  },
  editor: lexicalEditor(),
  secret: env.PAYLOAD_SECRET || '',
  csrf: env.SITE_URL ? [env.SITE_URL.replace(/\/$/, '')] : [],
  graphQL: {
    disablePlaygroundInProduction: true,
    disableIntrospectionInProduction: true,
    maxComplexity: 1000,
  },
  maxDepth: 4,
  upload: { limits: { fileSize: 15 * 1024 * 1024 }, abortOnLimit: true },
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: mongooseAdapter({ url: env.DATABASE_URL || '' }),
  // Without SMTP settings Payload prints emails to the server log instead.
  ...(env.SMTP_HOST
    ? {
        email: nodemailerAdapter({
          defaultFromAddress: env.SMTP_FROM || env.SMTP_USER || '',
          defaultFromName: 'Azizur Rahman Dulu website',
          skipVerify: true,
          transportOptions: {
            host: env.SMTP_HOST,
            port: Number(env.SMTP_PORT || 587),
            secure: Number(env.SMTP_PORT) === 465,
            auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
          },
        }),
      }
    : {}),
  sharp,
  plugins: [
    s3Storage({
      // Local disk is used until a bucket is set.
      enabled: Boolean(env.S3_BUCKET),
      collections: { media: true },
      bucket: env.S3_BUCKET || '',
      config: {
        endpoint: env.S3_ENDPOINT || undefined,
        region: env.S3_REGION || 'auto',
        forcePathStyle: env.S3_FORCE_PATH_STYLE === 'true',
        credentials: {
          accessKeyId: env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: env.S3_SECRET_ACCESS_KEY || '',
        },
      },
    }),
  ],
})
