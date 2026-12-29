import type { Metadata } from 'next'

import { getProfile, getSettings } from './content'
import type { Locale } from './i18n'
import { languageAlternates } from './site'

type Options = {
  locale: Locale
  /** Path after the language, for example "/cases". Empty for the home page. */
  path: string
  title?: string
  description?: string | null
  image?: string | null
  type?: 'website' | 'article'
  /** Keep a page without content out of search results. */
  empty?: boolean
}

export async function pageMetadata(options: Options): Promise<Metadata> {
  const { locale, path, type = 'website' } = options
  const [settings, profile] = await Promise.all([getSettings(locale), getProfile(locale)])
  const seoImage = settings.seo?.image
  const image =
    options.image || (seoImage && typeof seoImage === 'object' ? seoImage.url : null) || `/og-${locale}.png`
  const title = options.title ? `${options.title} | ${profile?.name}` : settings.seo?.title || profile?.name
  const description = options.description || settings.seo?.description || undefined

  return {
    title,
    description,
    alternates: languageAlternates(locale, path),
    ...(options.empty ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title,
      description,
      type,
      url: `/${locale}${path}`,
      siteName: profile?.name,
      locale: locale === 'bn' ? 'bn_BD' : 'en_GB',
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}
