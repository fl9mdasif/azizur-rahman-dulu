import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'

import { ContactAside } from '@/components/ContactAside'
import { PressList } from '@/components/lists'
import { PageHeader } from '@/components/PageHeader'
import { getPress, getVideos } from '@/lib/content'
import { formatDate, formatNumber, getDictionary, isLocale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'
import type { PressItem } from '@/payload-types'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = getDictionary(locale)
  const [press, videos] = await Promise.all([getPress(locale), getVideos(locale)])
  return pageMetadata({
    locale,
    path: '/media',
    title: t.nav.media,
    description: t.mediaIntro,
    empty: press.length + videos.length === 0,
  })
}

export default async function MediaPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)
  const [press, videos] = await Promise.all([getPress(locale), getVideos(locale)])
  // Newest year first, because the list is already sorted by date.
  const years = new Map<number, PressItem[]>()
  for (const item of press) {
    const year = new Date(item.date).getFullYear()
    years.set(year, [...(years.get(year) ?? []), item])
  }

  return (
    <>
      <PageHeader locale={locale} title={t.nav.media} intro={t.mediaIntro} path="/media" />
      <div className="wrap pb-16 md:pb-20">
        {press.length + videos.length === 0 && <p>{t.empty}</p>}
        {[...years].map(([year, items]) => (
          <section key={year} className="mb-10 grid gap-3 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-10">
            <h2 className="text-3xl text-green md:text-4xl">{formatNumber(year, locale)}</h2>
            <PressList items={items} locale={locale} />
          </section>
        ))}
        {videos.length > 0 && (
          <section className="mt-6">
            <h2 className="text-3xl text-green">{t.videosTitle}</h2>
            <ul className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {videos.map((video) => {
                const image = video.thumbnail && typeof video.thumbnail === 'object' ? video.thumbnail : null
                return (
                  <li key={video.id} className="reveal border-t border-rule pt-4">
                    <a href={video.url} target="_blank" rel="noopener noreferrer" className="link text-lg">
                      {image?.url && (
                        <Image src={image.url} alt="" width={480} height={270} className="mb-3 aspect-video object-cover" />
                      )}
                      {video.title}
                      <span className="sr-only"> {t.newTab}</span>
                    </a>
                    {video.date && <p className="mt-1 text-sm">{formatDate(video.date, locale)}</p>}
                  </li>
                )
              })}
            </ul>
          </section>
        )}
      </div>
      <ContactAside locale={locale} note={t.contactNote} />
    </>
  )
}
