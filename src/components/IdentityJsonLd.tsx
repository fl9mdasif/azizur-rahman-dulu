import { getProfile, getSettings } from '@/lib/content'
import type { Locale } from '@/lib/i18n'
import { siteUrl, telHref } from '@/lib/site'

import { JsonLd } from './JsonLd'

/** Who he is and where the chamber is, built only from what is published in the admin panel. */
export async function IdentityJsonLd({ locale }: { locale: Locale }) {
  const [profile, bn, en, settings] = await Promise.all([
    getProfile(locale),
    getProfile('bn'),
    getProfile('en'),
    getSettings(locale),
  ])
  if (!profile?.name) return null
  const portrait = profile.portrait && typeof profile.portrait === 'object' ? profile.portrait.url : null
  const schools = [...new Set((profile.education ?? []).map((row) => row.institution))]
  const links = (settings.socialLinks ?? []).map((row) => row.url)

  return (
    <JsonLd
      data={{
        '@graph': [
          {
            '@type': 'Person',
            '@id': `${siteUrl}/#person`,
            name: profile.name,
            alternateName: [bn?.name, en?.name].filter((name) => name && name !== profile.name),
            jobTitle: profile.designation,
            url: `${siteUrl}/${locale}`,
            ...(portrait ? { image: new URL(portrait, siteUrl).href } : {}),
            ...(schools.length ? { alumniOf: schools.map((name) => ({ '@type': 'CollegeOrUniversity', name })) } : {}),
            ...(links.length ? { sameAs: links } : {}),
          },
          {
            '@type': 'LegalService',
            '@id': `${siteUrl}/#chamber`,
            name: profile.name,
            url: `${siteUrl}/${locale}`,
            employee: { '@id': `${siteUrl}/#person` },
            ...(settings.phone ? { telephone: telHref(settings.phone).slice(4) } : {}),
            ...(settings.email ? { email: settings.email } : {}),
            ...(settings.address
              ? {
                  address: {
                    '@type': 'PostalAddress',
                    streetAddress: settings.address.replace(/\s*\n\s*/g, ', '),
                    addressCountry: 'BD',
                  },
                }
              : {}),
          },
        ],
      }}
    />
  )
}
