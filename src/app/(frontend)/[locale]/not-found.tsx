import { getDictionary, locales } from '@/lib/i18n'

// Next.js passes no params to this file, so it speaks both languages.
export default function NotFound() {
  return (
    <div className="wrap grid gap-12 py-20 md:grid-cols-2">
      {locales.map((locale) => {
        const t = getDictionary(locale)
        return (
          <section key={locale} lang={locale}>
            <h1 className="text-4xl text-green">{t.notFoundTitle}</h1>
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
