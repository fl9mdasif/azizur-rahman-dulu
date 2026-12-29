'use client'

import Link from 'next/link'
import { useState } from 'react'

import { formatDate, getDictionary, type Locale } from '@/lib/i18n'

import { FilterGroup } from './FilterGroup'

export type JournalEntry = {
  id: string
  slug: string
  title: string
  excerpt?: string | null
  publishedAt?: string | null
  category?: string
}

export function JournalList({ entries, locale }: { entries: JournalEntry[]; locale: Locale }) {
  const t = getDictionary(locale)
  const [category, setCategory] = useState('all')
  const categories = [...new Set(entries.flatMap((entry) => entry.category ?? []))]
  const shown = entries.filter((entry) => category === 'all' || entry.category === category)

  return (
    <>
      {categories.length > 1 && (
        <div className="mb-8">
          <FilterGroup
            label={t.filters.category}
            value={category}
            onChange={setCategory}
            options={[
              { value: 'all', text: t.filters.all },
              ...categories.map((name) => ({ value: name, text: name })),
            ]}
          />
        </div>
      )}
      <ul aria-live="polite">
        {shown.map((entry) => (
          <li key={entry.id} className="border-t border-rule py-6">
            <h2 className="text-2xl">
              <Link href={`/${locale}/journal/${entry.slug}`} className="link">
                {entry.title}
              </Link>
            </h2>
            <p className="mt-1 text-sm">
              {[entry.publishedAt && formatDate(entry.publishedAt, locale), entry.category].filter(Boolean).join(', ')}
            </p>
            {entry.excerpt && <p className="mt-2 max-w-[42rem]">{entry.excerpt}</p>}
          </li>
        ))}
      </ul>
    </>
  )
}
