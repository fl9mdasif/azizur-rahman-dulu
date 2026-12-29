'use client'

import { useState } from 'react'

import { getDictionary, type Locale } from '@/lib/i18n'
import type { Case } from '@/payload-types'

import { CauseList } from './CauseList'
import { FilterGroup } from './FilterGroup'

const roles = ['prosecution', 'defence', 'petitioner', 'complainant'] as const
const kinds = ['notable', 'reported'] as const

export function CaseBrowser({ cases, locale }: { cases: Case[]; locale: Locale }) {
  const t = getDictionary(locale)
  const [role, setRole] = useState('all')
  const [kind, setKind] = useState('all')
  const all = { value: 'all', text: t.filters.all }

  // Only offer choices that lead to at least one case.
  const roleOptions = roles
    .filter((value) => cases.some((item) => item.role === value))
    .map((value) => ({ value, text: t.roles[value] }))
  const kindOptions = kinds
    .filter((value) => cases.some((item) => item.kind === value))
    .map((value) => ({ value, text: t.kinds[value] }))

  const shown = cases.filter(
    (item) => (role === 'all' || item.role === role) && (kind === 'all' || item.kind === kind),
  )

  return (
    <>
      <div className="mb-8 grid gap-4">
        {roleOptions.length > 1 && (
          <FilterGroup label={t.filters.role} options={[all, ...roleOptions]} value={role} onChange={setRole} />
        )}
        {kindOptions.length > 1 && (
          <FilterGroup label={t.filters.kind} options={[all, ...kindOptions]} value={kind} onChange={setKind} />
        )}
      </div>
      <div aria-live="polite">
        {shown.length > 0 ? <CauseList cases={shown} locale={locale} t={t} /> : <p>{t.filters.none}</p>}
      </div>
    </>
  )
}
