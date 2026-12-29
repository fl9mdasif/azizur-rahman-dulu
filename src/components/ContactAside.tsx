import Link from 'next/link'

import { getSettings } from '@/lib/content'
import { getDictionary, type Locale } from '@/lib/i18n'
import { displayPhone, telHref } from '@/lib/site'

import { PhoneIcon } from './icons'

/** The call and booking block that closes every inner page. */
export async function ContactAside({ locale, note }: { locale: Locale; note?: string }) {
  const t = getDictionary(locale)
  const settings = await getSettings(locale)
  return (
    <aside aria-label={t.contactTitle} className="on-green bg-green text-paper">
      <div className="wrap flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between md:py-12">
        <p className="max-w-[34rem] font-display text-2xl leading-snug">{note ?? t.practiceCta}</p>
        <div className="flex flex-wrap gap-3">
          {settings.phone && (
            <a href={telHref(settings.phone)} className="button button-paper gap-2">
              <PhoneIcon />
              {displayPhone(settings.phone)}
            </a>
          )}
          <Link href={`/${locale}/contact`} className="button button-outline-paper">
            {t.book}
          </Link>
        </div>
      </div>
    </aside>
  )
}
