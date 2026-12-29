import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ContactAside } from '@/components/ContactAside'
import { JsonLd } from '@/components/JsonLd'
import { PageHeader } from '@/components/PageHeader'
import { getFaqs } from '@/lib/content'
import { getDictionary, isLocale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = getDictionary(locale)
  const faqs = await getFaqs(locale)
  return pageMetadata({
    locale,
    path: '/faq',
    title: t.nav.faq,
    description: t.faqIntro,
    empty: faqs.length === 0,
  })
}

export default async function FaqPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)
  const faqs = await getFaqs(locale)
  return (
    <>
      {faqs.length > 0 && (
        <JsonLd
          data={{
            '@type': 'FAQPage',
            mainEntity: faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: { '@type': 'Answer', text: faq.answer },
            })),
          }}
        />
      )}
      <PageHeader locale={locale} title={t.nav.faq} intro={t.faqIntro} path="/faq" />
      <div className="wrap pb-16 md:pb-20">
        {faqs.length === 0 && <p>{t.empty}</p>}
        <div className="max-w-[52rem]">
          {faqs.map((faq) => (
            <details key={faq.id} className="faq border-t border-rule">
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 py-3 font-display text-xl">
                {faq.question}
              </summary>
              <p className="max-w-[42rem] pb-6 text-lg whitespace-pre-line">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
      <ContactAside locale={locale} note={t.contactNote} />
    </>
  )
}
