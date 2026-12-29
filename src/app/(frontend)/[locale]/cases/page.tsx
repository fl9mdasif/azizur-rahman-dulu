import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { CaseBrowser } from '@/components/CaseBrowser'
import { ContactAside } from '@/components/ContactAside'
import { PageHeader } from '@/components/PageHeader'
import { getCases } from '@/lib/content'
import { getDictionary, isLocale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = getDictionary(locale)
  const cases = await getCases(locale)
  return pageMetadata({
    locale,
    path: '/cases',
    title: t.nav.cases,
    description: t.casesNote,
    empty: cases.length === 0,
  })
}

export default async function CasesPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)
  const cases = await getCases(locale)
  return (
    <>
      <PageHeader locale={locale} title={t.nav.cases} intro={t.casesNote} path="/cases" />
      <div className="wrap pb-16 md:pb-20">
        {cases.length ? <CaseBrowser cases={cases} locale={locale} /> : <p>{t.empty}</p>}
      </div>
      <ContactAside locale={locale} note={t.contactNote} />
    </>
  )
}
