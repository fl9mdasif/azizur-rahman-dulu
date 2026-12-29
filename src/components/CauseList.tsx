import Link from 'next/link'
import type { ReactNode } from 'react'

import { type Dictionary, formatDate, formatNumber, type Locale } from '@/lib/i18n'
import type { Case } from '@/payload-types'

const columns =
  'md:grid md:grid-cols-[3rem_minmax(0,2.2fr)_minmax(0,1.6fr)_minmax(0,1.5fr)_minmax(0,1.7fr)] md:gap-x-6'

type Props = { cases: Case[]; locale: Locale; t: Dictionary; level?: 'h2' | 'h3' }

/** Cases set out like the daily cause list that hangs outside a courtroom. */
export function CauseList({ cases, locale, t, level: Heading = 'h3' }: Props) {
  return (
    <div className="file-edge">
      <div className="hidden border-b-2 border-green pb-2 text-sm font-semibold text-green md:block">
        <div aria-hidden="true" className={columns}>
          <span>{t.columns.number}</span>
          <span>{t.columns.matter}</span>
          <span>{t.columns.court}</span>
          <span>{t.columns.role}</span>
          <span>{t.columns.stage}</span>
        </div>
      </div>
      <ol>
        {cases.map((item, index) => (
          <li key={item.id} className={`reveal border-b border-rule py-5 ${columns}`}>
            <span aria-hidden="true" className="hidden font-display text-xl text-green md:block">
              {formatNumber(index + 1, locale)}
            </span>
            <div>
              <Heading className="text-xl md:text-[1.35rem]">
                <Link href={`/${locale}/cases/${item.slug}`} className="link -my-2 inline-block py-2 hover:text-green">
                  {item.title}
                </Link>
              </Heading>
              {item.date && (
                <p className="mt-1 text-sm">
                  <time dateTime={item.date.slice(0, 10)}>{formatDate(item.date, locale)}</time>
                </p>
              )}
              {item.sourceName && (
                <p className="text-sm">
                  {t.source}: {item.sourceName}
                </p>
              )}
            </div>
            <Cell label={t.columns.court}>{item.court}</Cell>
            <Cell label={t.columns.role}>
              <strong className="font-semibold text-green">{t.roles[item.role]}</strong>
              {item.roleDetail && <span className="block">{item.roleDetail}</span>}
            </Cell>
            {item.stage && <Cell label={t.columns.stage}>{item.stage}</Cell>}
          </li>
        ))}
      </ol>
    </div>
  )
}

function Cell({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mt-2 grid grid-cols-[5.5rem_1fr] gap-3 md:mt-0 md:block">
      <span className="text-sm font-semibold md:sr-only">{label}</span>
      <div>{children}</div>
    </div>
  )
}
