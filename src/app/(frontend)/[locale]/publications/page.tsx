import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ContactAside } from '@/components/ContactAside'
import { PageHeader } from '@/components/PageHeader'
import { getPublications } from '@/lib/content'
import { formatNumber, getDictionary, isLocale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = getDictionary(locale)
  const items = await getPublications(locale)
  return pageMetadata({
    locale,
    path: '/publications',
    title: t.nav.publications,
    description: t.publicationsIntro,
    empty: items.length === 0,
  })
}

export default async function PublicationsPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)
  const items = await getPublications(locale)
  return (
    <>
      <PageHeader locale={locale} title={t.nav.publications} intro={t.publicationsIntro} path="/publications" />
      <div className="wrap pb-16 md:pb-20">
        {items.length === 0 && <p>{t.empty}</p>}
        <ul>
          {items.map((item) => {
            const file = item.file && typeof item.file === 'object' ? item.file.url : null
            return (
              <li
                key={item.id}
                className="reveal grid gap-6 border-t border-rule py-8 sm:grid-cols-[8.5rem_minmax(0,1fr)] md:gap-12"
              >
                {/* A cloth-bound spine stands in until a real cover is supplied. */}
                <div
                  aria-hidden="true"
                  className="hidden aspect-[3/4] content-between border-l-[10px] border-file bg-green p-3 text-paper sm:grid"
                >
                  <span className="font-display text-base leading-snug">{item.title}</span>
                  {item.year && <span className="text-sm">{formatNumber(item.year, locale)}</span>}
                </div>
                <div>
                  <h2 className="text-2xl text-green md:text-3xl">{item.title}</h2>
                  <p className="mt-2">
                    {[t.publicationKinds[item.kind], item.publisher, item.year && formatNumber(item.year, locale)]
                      .filter(Boolean)
                      .join(', ')}
                  </p>
                  {item.summary && <p className="mt-3 max-w-[42rem]">{item.summary}</p>}
                  <p className="mt-3 flex flex-wrap gap-x-6">
                    {file && (
                      <a href={file} className="link inline-flex min-h-11 items-center font-semibold">
                        {t.readPdf}
                      </a>
                    )}
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link inline-flex min-h-11 items-center"
                      >
                        {t.publicationLink}
                        <span className="sr-only">
                          : {item.title} {t.newTab}
                        </span>
                      </a>
                    )}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
      <ContactAside locale={locale} note={t.contactNote} />
    </>
  )
}
