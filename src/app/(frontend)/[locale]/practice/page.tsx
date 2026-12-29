import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ContactAside } from '@/components/ContactAside'
import { PageHeader } from '@/components/PageHeader'
import { getPracticeAreas } from '@/lib/content'
import { getDictionary, isLocale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = getDictionary(locale)
  const areas = await getPracticeAreas(locale)
  return pageMetadata({
    locale,
    path: '/practice',
    title: t.nav.practice,
    description: areas.length ? `${t.practiceIntro} ${areas.map((area) => area.title).join(', ')}` : t.practiceIntro,
    empty: areas.length === 0,
  })
}

export default async function PracticePage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)
  const areas = await getPracticeAreas(locale)

  return (
    <>
      <PageHeader locale={locale} title={t.nav.practice} intro={t.practiceIntro} path="/practice" />
      <div className="wrap pb-16">
        {areas.length === 0 && <p>{t.empty}</p>}
        {areas.map((area) => (
          <section
            key={area.id}
            className="reveal grid gap-4 border-t border-rule py-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12"
          >
            <h2 className="text-2xl md:text-3xl">
              <Link href={`/${locale}/practice/${area.slug}`} className="link -my-2 inline-block py-2 text-green">
                {area.title}
              </Link>
            </h2>
            <div>
              <p className="text-lg">{area.summary}</p>
              {(area.scope ?? []).length > 0 && (
                <ul className="mt-3 list-disc pl-5 marker:text-file">
                  {area.scope?.map((point) => (
                    <li key={point.id}>{point.text}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
      </div>
      <ContactAside locale={locale} />
    </>
  )
}
