import '../globals.css'

import type { Metadata, Viewport } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { PhoneIcon } from '@/components/icons'
import { LanguageSwitch } from '@/components/LanguageSwitch'
import { MobileBar } from '@/components/MobileBar'
import { NavLinks } from '@/components/NavLinks'
import { getProfile, getSections, getSettings } from '@/lib/content'
import { defaultLocale, getDictionary, isLocale } from '@/lib/i18n'
import { navItems } from '@/lib/nav'
import { displayPhone, mapHref, siteUrl, telHref } from '@/lib/site'

type Params = { params: Promise<{ locale: string }> }

// Pages are built on the first visit, then refreshed when content is saved in the admin panel.
export const revalidate = 3600
export const generateStaticParams = () => []

export const viewport: Viewport = { themeColor: '#0f3b30', viewportFit: 'cover' }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params
  const lang = isLocale(locale) ? locale : defaultLocale
  const [settings, profile] = await Promise.all([getSettings(lang), getProfile(lang)])
  return {
    metadataBase: new URL(siteUrl),
    robots: settings.allowIndexing ? undefined : { index: false, follow: false },
    appleWebApp: { capable: true, title: profile?.name, statusBarStyle: 'default' },
  }
}

export default async function LocaleLayout({ children, params }: Params & { children: ReactNode }) {
  const { locale: raw } = await params
  const locale = isLocale(raw) ? raw : defaultLocale
  const t = getDictionary(locale)
  const [settings, profile, sections] = await Promise.all([
    getSettings(locale),
    getProfile(locale),
    getSections(),
  ])
  const items = navItems(sections, locale, t)
  const phone = settings.phone
    ? { href: telHref(settings.phone), text: displayPhone(settings.phone) }
    : undefined
  const map = settings.address ? mapHref(settings.address) : undefined

  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-green focus:px-4 focus:py-2 focus:text-paper"
        >
          {t.skip}
        </a>
        <header className="app-bar">
          <div className="wrap flex min-h-14 items-center justify-between gap-5 lg:min-h-20">
            <Link href={`/${locale}`} className="inline-flex min-h-11 items-center gap-3 text-green">
              <span className="font-display text-xl leading-none lg:text-2xl">{profile?.name}</span>
              <span className="hidden text-sm text-ink xl:inline">{profile?.designation}</span>
            </Link>
            <div className="flex items-center gap-5">
              {phone && (
                <a href={phone.href} className="hidden min-h-11 items-center gap-2 font-semibold lg:inline-flex">
                  <PhoneIcon />
                  {phone.text}
                </a>
              )}
              <LanguageSwitch locale={locale} text={t.switchTo} label={t.switchLabel} />
              <Link href={`/${locale}/contact`} className="button button-solid hidden lg:inline-flex">
                {t.book}
              </Link>
            </div>
          </div>
          <div className="hidden border-t border-rule lg:block">
            <nav aria-label={t.menu} className="wrap">
              <NavLinks items={items} />
            </nav>
          </div>
        </header>

        <main id="main" className="flex-1">
          {children}
        </main>

        <footer className="border-t border-rule text-[0.95rem]">
          <div className="wrap grid gap-10 py-12 md:grid-cols-[minmax(0,3fr)_minmax(0,4fr)]">
            <div>
              <p className="font-display text-xl text-green">{profile?.name}</p>
              <p>{profile?.designation}</p>
              {settings.address && <address className="mt-4 whitespace-pre-line not-italic">{settings.address}</address>}
              {phone && (
                <a href={phone.href} className="link mt-3 inline-flex min-h-11 items-center font-semibold">
                  {phone.text}
                </a>
              )}
              {settings.email && (
                <p>
                  <a href={`mailto:${settings.email}`} className="link inline-flex min-h-11 items-center break-all">
                    {settings.email}
                  </a>
                </p>
              )}
              {(settings.socialLinks ?? []).length > 0 && (
                <ul className="flex flex-wrap gap-x-5">
                  {settings.socialLinks?.map((link) => (
                    <li key={link.id}>
                      <a href={link.url} rel="me noopener" className="link inline-flex min-h-11 items-center">
                        {link.platform}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <ul className="grid grid-cols-2 content-start gap-x-8 sm:grid-cols-3">
              {items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-11 items-center hover:underline">
                    {item.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="wrap text-sm">
            <div className="border-t border-rule py-6">
              <p className="max-w-[46rem]">{t.disclaimer}</p>
              <p className="mt-1 flex flex-wrap gap-x-6">
                <Link href={`/${locale}/privacy`} className="link inline-flex min-h-11 items-center">
                  {t.nav.privacy}
                </Link>
                <Link href={`/${locale}/disclaimer`} className="link inline-flex min-h-11 items-center">
                  {t.nav.disclaimer}
                </Link>
              </p>
            </div>
          </div>
        </footer>

        <MobileBar
          locale={locale}
          t={{ tabs: t.tabs, menu: t.menu, close: t.close, map: t.map }}
          items={items}
          phone={phone}
          email={settings.email}
          map={map}
        />
      </body>
    </html>
  )
}
