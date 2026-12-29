import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'

import { ContactAside } from '@/components/ContactAside'
import { JsonLd } from '@/components/JsonLd'
import { PageHeader } from '@/components/PageHeader'
import { RichContent } from '@/components/RichContent'
import { getPosts } from '@/lib/content'
import { formatDate, getDictionary, isLocale, type Locale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'
import { siteUrl } from '@/lib/site'

type Props = { params: Promise<{ locale: string; slug: string }> }

export const generateStaticParams = () => []

const findPost = async (locale: Locale, slug: string) =>
  (await getPosts(locale)).find((post) => post.slug === slug)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const post = await findPost(locale, slug)
  if (!post) return {}
  return pageMetadata({
    locale,
    path: `/journal/${slug}`,
    title: post.title,
    description: post.excerpt,
    image: post.cover && typeof post.cover === 'object' ? post.cover.url : null,
    type: 'article',
  })
}

export default async function JournalArticlePage({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)
  const post = await findPost(locale, slug)
  if (!post) notFound()
  const cover = post.cover && typeof post.cover === 'object' ? post.cover : null

  return (
    <>
      <JsonLd
        data={{
          '@type': 'Article',
          headline: post.title,
          inLanguage: locale,
          datePublished: post.publishedAt ?? post.createdAt,
          dateModified: post.updatedAt,
          mainEntityOfPage: `${siteUrl}/${locale}/journal/${slug}`,
          author: { '@id': `${siteUrl}/#person` },
          ...(cover?.url ? { image: new URL(cover.url, siteUrl).href } : {}),
        }}
      />
      <article>
        <PageHeader
          locale={locale}
          title={post.title}
          intro={post.publishedAt ? formatDate(post.publishedAt, locale) : null}
          path={`/journal/${slug}`}
          parent={{ title: t.nav.journal, path: '/journal' }}
        />
        <div className="wrap pb-16 text-lg">
          {cover?.url && (
            <Image
              src={cover.url}
              alt={cover.alt}
              width={cover.width ?? 1200}
              height={cover.height ?? 675}
              priority
              className="mb-10 h-auto w-full max-w-[52rem]"
            />
          )}
          <RichContent data={post.body} locale={locale} />
          <p className="mt-12 max-w-[42rem] border-t border-rule pt-4 text-base">{t.journalIntro}</p>
        </div>
      </article>
      <ContactAside locale={locale} note={t.contactNote} />
    </>
  )
}
