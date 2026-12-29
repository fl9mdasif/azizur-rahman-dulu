import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CauseList } from '@/components/CauseList'
import { ContactAside } from '@/components/ContactAside'
import { PageHeader } from '@/components/PageHeader'
import { RichContent } from '@/components/RichContent'
import { getCases, getPracticeAreas } from '@/lib/content'
import { getDictionary, isLocale, type Locale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

type Props = { params: Promise<{ locale: string; slug: string }> }

export const generateStaticParams = () => []

const findArea = async (locale: Locale, slug: string) =>
  (await getPracticeAreas(locale)).find((area) => area.slug === slug)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const area = await findArea(locale, slug)
  if (!area) return {}
  return pageMetadata({ locale, path: `/practice/${slug}`, title: area.title, description: area.summary })
}

export default async function PracticeAreaPage({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)
  const [area, areas, cases] = await Promise.all([
    findArea(locale, slug),
    getPracticeAreas(locale),
    getCases(locale),
  ])
  if (!area) notFound()
  const related = cases.filter((item) =>
    item.practiceAreas?.some((link) => (typeof link === 'object' ? link.id : link) === area.id),
  )

  return (
    <>
      <PageHeader
        locale={locale}
        title={area.title}
        intro={area.summary}
        path={`/practice/${slug}`}
        parent={{ title: t.nav.practice, path: '/practice' }}
      />
      <div className="wrap grid gap-12 pb-14 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-20">
        <div>
          {(area.scope ?? []).length > 0 && (
            <section>
              <h2 className="text-2xl text-green">{t.scopeTitle}</h2>
              <ul className="mt-4">
                {area.scope?.map((point) => (
                  <li key={point.id} className="reveal border-t border-rule py-3.5 text-lg">
                    {point.text}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {area.body && (
            <div className="mt-10 text-lg">
              <RichContent data={area.body} locale={locale} />
            </div>
          )}
        </div>
        <nav aria-label={t.otherAreas}>
          <h2 className="text-2xl text-green">{t.otherAreas}</h2>
          <ul className="mt-4">
            {areas
              .filter((other) => other.id !== area.id)
              .map((other) => (
                <li key={other.id} className="border-t border-rule">
                  <Link href={`/${locale}/practice/${other.slug}`} className="link flex min-h-12 items-center">
                    {other.title}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </div>
      {related.length > 0 && (
        <section className="wrap pb-16 md:pb-20">
          <h2 className="mb-6 text-3xl text-green">{t.relatedCases}</h2>
          <CauseList cases={related} locale={locale} t={t} />
        </section>
      )}
      <ContactAside locale={locale} />
    </>
  )
}
