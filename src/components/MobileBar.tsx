'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

import type { Dictionary, Locale } from '@/lib/i18n'
import type { NavItem } from '@/lib/nav'

import { CalendarIcon, CasesIcon, CloseIcon, HomeIcon, MailIcon, MenuIcon, PhoneIcon, PinIcon } from './icons'
import { isCurrent } from './NavLinks'

type Props = {
  locale: Locale
  t: Pick<Dictionary, 'tabs' | 'menu' | 'close' | 'map'>
  items: NavItem[]
  phone?: { href: string; text: string }
  email?: string | null
  map?: string
}

/** Phones get an app-style tab bar. The last tab opens a sheet with every section. */
export function MobileBar({ locale, t, items, phone, email, map }: Props) {
  const path = usePathname()
  const sheet = useRef<HTMLDialogElement>(null)

  useEffect(() => sheet.current?.close(), [path])

  const tab = (href: string, active: boolean) => ({
    href,
    'aria-current': active ? ('page' as const) : undefined,
    className: 'tab',
  })

  return (
    <>
      <nav aria-label={t.menu} className="tab-bar lg:hidden">
        <Link {...tab(`/${locale}`, path === `/${locale}`)}>
          <HomeIcon />
          {t.tabs.home}
        </Link>
        <Link {...tab(`/${locale}/cases`, isCurrent(path, `/${locale}/cases`))}>
          <CasesIcon />
          {t.tabs.cases}
        </Link>
        {phone && (
          <a href={phone.href} className="tab tab-call">
            <span className="tab-call-mark">
              <PhoneIcon />
            </span>
            {t.tabs.call}
          </a>
        )}
        <Link {...tab(`/${locale}/contact`, isCurrent(path, `/${locale}/contact`))}>
          <CalendarIcon />
          {t.tabs.book}
        </Link>
        <button type="button" className="tab" aria-haspopup="dialog" onClick={() => sheet.current?.showModal()}>
          <MenuIcon />
          {t.tabs.menu}
        </button>
      </nav>

      <dialog
        ref={sheet}
        aria-label={t.menu}
        className="sheet lg:hidden"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        <div className="px-5 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between">
            <p className="font-display text-2xl text-green">{t.menu}</p>
            <button
              type="button"
              aria-label={t.close}
              className="-mr-2 grid size-12 place-items-center"
              onClick={() => sheet.current?.close()}
            >
              <CloseIcon />
            </button>
          </div>
          <ul className="mt-1">
            {items.map((item) => (
              <li key={item.href} className="border-t border-rule">
                <Link
                  href={item.href}
                  aria-current={isCurrent(path, item.href) ? 'page' : undefined}
                  className="sheet-link"
                  onClick={() => sheet.current?.close()}
                >
                  {item.text}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-2 border-t-2 border-green pt-2">
            {phone && (
              <li>
                <a href={phone.href} className="flex min-h-12 items-center gap-3 text-lg font-semibold">
                  <PhoneIcon />
                  {phone.text}
                </a>
              </li>
            )}
            {email && (
              <li>
                <a href={`mailto:${email}`} className="flex min-h-12 items-center gap-3 break-all">
                  <MailIcon />
                  {email}
                </a>
              </li>
            )}
            {map && (
              <li>
                <a
                  href={map}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center gap-3"
                >
                  <PinIcon />
                  {t.map}
                </a>
              </li>
            )}
          </ul>
        </div>
      </dialog>
    </>
  )
}
