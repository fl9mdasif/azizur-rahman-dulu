import type { Locale } from './i18n'

export const siteUrl = (process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, '')

/** 01716832308 becomes +8801716832308, which works from any country. */
export const telHref = (phone: string): string =>
  `tel:+88${phone.replace(/\D/g, '').replace(/^88/, '')}`

export const displayPhone = (phone: string): string => phone.replace(/^(01\d{3})(\d{6})$/, '$1-$2')

export const mapHref = (address: string): string =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.replace(/\s*\n\s*/g, ', '))}`

export const languageAlternates = (locale: Locale, path = '') => ({
  canonical: `${siteUrl}/${locale}${path}`,
  languages: {
    bn: `${siteUrl}/bn${path}`,
    en: `${siteUrl}/en${path}`,
    'x-default': `${siteUrl}/bn${path}`,
  },
})
