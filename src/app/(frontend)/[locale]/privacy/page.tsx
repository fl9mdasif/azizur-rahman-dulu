import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { PageHeader } from '@/components/PageHeader'
import { RichContent } from '@/components/RichContent'
import { getLegalPages } from '@/lib/content'
import { getDictionary, isLocale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return isLocale(locale)
    ? pageMetadata({ locale, path: '/privacy', title: getDictionary(locale).nav.privacy })
    : {}
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)
  const legal = await getLegalPages(locale)
  return (
    <>
      <PageHeader locale={locale} title={t.nav.privacy} path="/privacy" />
      <div className="wrap pb-20 text-lg">
        {legal.privacy ? <RichContent data={legal.privacy} locale={locale} /> : <p>{t.empty}</p>}
      </div>
    </>
  )
}
