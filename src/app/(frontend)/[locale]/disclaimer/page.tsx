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
    ? pageMetadata({ locale, path: '/disclaimer', title: getDictionary(locale).nav.disclaimer })
    : {}
}

export default async function DisclaimerPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)
  const legal = await getLegalPages(locale)
  return (
    <>
      <PageHeader locale={locale} title={t.nav.disclaimer} path="/disclaimer" />
      <div className="wrap pb-20 text-lg">
        {legal.disclaimer ? <RichContent data={legal.disclaimer} locale={locale} /> : <p>{t.empty}</p>}
      </div>
    </>
  )
}
