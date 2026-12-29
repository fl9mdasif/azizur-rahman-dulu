import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { CourseList } from '@/components/lists'
import { PageHeader } from '@/components/PageHeader'
import { getCourses } from '@/lib/content'
import { getDictionary, isLocale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = getDictionary(locale)
  const courses = await getCourses(locale)
  return pageMetadata({
    locale,
    path: '/training',
    title: t.trainingTitle,
    description: t.trainingIntro,
    empty: courses.length === 0,
  })
}

export default async function TrainingPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)
  const courses = await getCourses(locale)
  return (
    <>
      <PageHeader locale={locale} title={t.trainingTitle} intro={t.trainingIntro} path="/training" />
      <div className="wrap pb-20 md:pb-28">
        {courses.length ? <CourseList items={courses} locale={locale} level="h2" /> : <p>{t.empty}</p>}
      </div>
    </>
  )
}
