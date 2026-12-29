import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ContactAside } from '@/components/ContactAside'
import { PageHeader } from '@/components/PageHeader'
import { Timeline } from '@/components/Timeline'
import { getCases } from '@/lib/content'
import { formatDate, getDictionary, isLocale, type Locale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

type Props = { params: Promise<{ locale: string; slug: string }> }

export const generateStaticParams = () => []

const findCase = async (locale: Locale, slug: string) =>
  (await getCases(locale)).find((item) => item.slug === slug)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const item = await findCase(locale, slug)
  if (!item) return {}
  return pageMetadata({
    locale,
    path: `/cases/${slug}`,
    title: item.title,
    description: item.summary || [item.court, item.stage].filter(Boolean).join(', '),
  })
}

export default async function CasePage({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)
  const item = await findCase(locale, slug)
  if (!item) notFound()
  const judgment = item.judgment && typeof item.judgment === 'object' ? item.judgment.url : null
  const areas = (item.practiceAreas ?? []).flatMap((area) => (typeof area === 'object' ? area : []))
  const facts: [string, string | null | undefined][] = [
    [t.columns.court, item.court],
    [t.columns.role, [t.roles[item.role], item.roleDetail].filter(Boolean).join(', ')],
    [t.columns.stage, item.stage],
    [t.caseDetail.citation, item.citation],
    [t.source, item.sourceName],
  ]

  return (
    <>
      <PageHeader
        locale={locale}
        title={item.title}
        path={`/cases/${slug}`}
        parent={{ title: t.nav.cases, path: '/cases' }}
      />
      <div className="wrap grid gap-12 pb-16 md:pb-20 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-20">
        <div className="border-l-[6px] border-file pl-5 md:pl-8">
          <dl>
            {facts.map(
              ([label, value]) =>
                value && (
                  <div key={label} className="border-b border-rule py-4 sm:grid sm:grid-cols-[8rem_1fr] sm:gap-6">
                    <dt className="font-semibold text-green">{label}</dt>
                    <dd className="text-lg">{value}</dd>
                  </div>
                ),
            )}
          </dl>
          {item.summary && (
            <section className="mt-8">
              <h2 className="text-2xl text-green">{t.aboutCase}</h2>
              <p className="mt-3 max-w-[40rem] text-lg">{item.summary}</p>
            </section>
          )}
          {judgment && (
            <a href={judgment} className="button button-line mt-8">
              {t.caseDetail.judgment}
            </a>
          )}
          {areas.length > 0 && (
            <p className="mt-8 flex flex-wrap gap-x-6">
              {areas.map((area) => (
                <Link
                  key={area.id}
                  href={`/${locale}/practice/${area.slug}`}
                  className="link inline-flex min-h-11 items-center"
                >
                  {area.title}
                </Link>
              ))}
            </p>
          )}
        </div>
        {(item.timeline ?? []).length > 0 && (
          <section>
            <h2 className="mb-6 text-2xl text-green">{t.timelineTitle}</h2>
            <Timeline
              items={(item.timeline ?? []).map((row) => ({
                id: row.id,
                when: formatDate(row.date, locale),
                dateTime: row.date.slice(0, 10),
                what: row.event,
              }))}
            />
          </section>
        )}
      </div>
      <ContactAside locale={locale} note={t.contactNote} />
    </>
  )
}
