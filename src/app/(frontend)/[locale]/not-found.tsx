import { getDictionary, locales } from '@/lib/i18n'

// Next.js passes no params to this file, so it speaks both languages.
export default function NotFound() {
  return (
    <div className="wrap grid gap-12 py-20 md:grid-cols-2">
      {locales.map((locale, index) => {
        const t = getDictionary(locale)
        const Heading = index === 0 ? 'h1' : 'h2'
        return (
          <section key={locale} lang={locale}>
            <Heading className="text-4xl text-green">{t.notFoundTitle}</Heading>
            <p className="mt-3">{t.notFoundBody}</p>
            <a href={`/${locale}`} className="button button-solid mt-6">
              {t.home}
            </a>
          </section>
        )
      })}
    </div>
  )
}
