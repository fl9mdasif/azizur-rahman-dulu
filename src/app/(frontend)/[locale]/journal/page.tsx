import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { JournalList } from '@/components/JournalList'
import { PageHeader } from '@/components/PageHeader'
import { getPosts } from '@/lib/content'
import { getDictionary, isLocale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = getDictionary(locale)
  const posts = await getPosts(locale)
  return pageMetadata({
    locale,
    path: '/journal',
    title: t.nav.journal,
    description: t.journalIntro,
    empty: posts.length === 0,
  })
}

export default async function JournalPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)
  const posts = await getPosts(locale)
  const entries = posts.map((post) => ({
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    publishedAt: post.publishedAt,
    category: post.category && typeof post.category === 'object' ? post.category.title : undefined,
  }))
  return (
    <>
      <PageHeader locale={locale} title={t.nav.journal} intro={t.journalIntro} path="/journal" />
      <div className="wrap pb-20">
        {entries.length ? <JournalList entries={entries} locale={locale} /> : <p>{t.empty}</p>}
      </div>
    </>
  )
}
