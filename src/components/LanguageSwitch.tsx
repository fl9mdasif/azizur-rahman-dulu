'use client'

import { usePathname } from 'next/navigation'

import type { Locale } from '@/lib/i18n'

type Props = { locale: Locale; text: string; label: string }

/** A plain link: a full page load is needed to change `lang` on the html element. */
export function LanguageSwitch({ locale, text, label }: Props) {
  const other: Locale = locale === 'bn' ? 'en' : 'bn'
  const path = usePathname().replace(/^\/(bn|en)(?=\/|$)/, `/${other}`)
  return (
    <a
      href={path}
      hrefLang={other}
      lang={other}
      title={label}
      className="link inline-flex min-h-11 items-center font-semibold"
    >
      {text}
    </a>
  )
}
