import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ConsultationForm } from '@/components/ConsultationForm'
import { IdentityJsonLd } from '@/components/IdentityJsonLd'
import { PageHeader } from '@/components/PageHeader'
import { getSettings } from '@/lib/content'
import { getDictionary, isLocale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'
import { displayPhone, mapHref, telHref } from '@/lib/site'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const [t, settings] = [getDictionary(locale), await getSettings(locale)]
  return pageMetadata({
    locale,
    path: '/contact',
    title: t.nav.contact,
    description: [t.contactIntro, settings.address?.replace(/\s*\n\s*/g, ', ')].filter(Boolean).join(' '),
  })
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDictionary(locale)
  const settings = await getSettings(locale)
  const phone = settings.phone
    ? { href: telHref(settings.phone), text: displayPhone(settings.phone) }
    : undefined

  return (
    <>
      <IdentityJsonLd locale={locale} />
      <PageHeader locale={locale} title={t.nav.contact} intro={t.contactIntro} path="/contact" />
      <div className="wrap grid gap-12 pb-20 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20">
        <div className="on-green self-start bg-green p-6 text-paper md:p-9 lg:sticky lg:top-8">
          {phone && (
            <>
              <h2 className="text-lg">{t.phone}</h2>
              <a
                href={phone.href}
                className="inline-block min-h-11 text-[clamp(1.9rem,8vw,2.5rem)] leading-tight font-semibold hover:underline hover:decoration-1"
              >
                {phone.text}
              </a>
            </>
          )}
          <p className="mt-2">{t.contactNote}</p>
          <dl className="mt-7 grid gap-5 border-t border-paper/40 pt-6">
            {settings.address && (
              <div>
                <dt className="text-sm font-semibold">{t.chamber}</dt>
                <dd className="whitespace-pre-line">{settings.address}</dd>
                <dd>
                  <a
                    href={mapHref(settings.address)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link inline-flex min-h-11 items-center"
                  >
                    {t.map}
                    <span className="sr-only"> {t.newTab}</span>
                  </a>
                </dd>
              </div>
            )}
            {settings.email && (
              <div>
                <dt className="text-sm font-semibold">{t.email}</dt>
                <dd>
                  <a href={`mailto:${settings.email}`} className="link inline-flex min-h-11 items-center break-all">
                    {settings.email}
                  </a>
                </dd>
              </div>
            )}
            {settings.officeHours && (
              <div>
                <dt className="text-sm font-semibold">{t.hours}</dt>
                <dd className="whitespace-pre-line">{settings.officeHours}</dd>
              </div>
            )}
            {settings.whatsapp && (
              <div>
                <dt className="text-sm font-semibold">WhatsApp</dt>
                <dd>
                  <a
                    href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`}
                    className="link inline-flex min-h-11 items-center"
                  >
                    {settings.whatsapp}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
        <ConsultationForm locale={locale} phone={phone} />
      </div>
    </>
  )
}
