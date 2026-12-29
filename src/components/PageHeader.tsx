import Link from 'next/link'

import { getDictionary, type Locale } from '@/lib/i18n'
import { siteUrl } from '@/lib/site'

import { JsonLd } from './JsonLd'

type Props = {
  locale: Locale
  title: string
  intro?: string | null
  /** Path of this page after the language, for example "/cases/abc". */
  path: string
  parent?: { title: string; path: string }
}

export function PageHeader({ locale, title, intro, path, parent }: Props) {
  const t = getDictionary(locale)
  const trail = [{ title: t.nav.home, path: '' }, ...(parent ? [parent] : []), { title, path }]
  return (
    <div className="wrap pt-8 pb-10 md:pt-12 md:pb-14">
      <JsonLd
        data={{
          '@type': 'BreadcrumbList',
          itemListElement: trail.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.title,
            item: `${siteUrl}/${locale}${item.path}`,
          })),
        }}
      />
      <nav aria-label={t.breadcrumb}>
        <ol className="flex flex-wrap items-center gap-x-2 text-sm">
          {trail.slice(0, -1).map((item) => (
            <li key={item.path} className="flex items-center gap-2">
              <Link href={`/${locale}${item.path}`} className="link inline-flex min-h-11 items-center">
                {item.title}
              </Link>
              <span aria-hidden="true">/</span>
            </li>
          ))}
          <li aria-current="page">{title}</li>
        </ol>
      </nav>
      <h1 className="mt-3 max-w-[50rem] text-[clamp(2.2rem,7vw,3.75rem)] text-green">{title}</h1>
      {intro && <p className="mt-4 max-w-[42rem] text-lg">{intro}</p>}
    </div>
  )
}
