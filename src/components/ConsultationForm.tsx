'use client'

import { type FormEvent, type ReactNode, startTransition, useActionState, useEffect, useRef, useState } from 'react'

import { sendConsultation } from '@/app/(frontend)/[locale]/contact/actions'
import { type FieldError, type FormState, matterValues, readConsultation, timeValues, today } from '@/lib/consultation'
import { getDictionary, type Locale } from '@/lib/i18n'

import { LockIcon } from './icons'

type Props = { locale: Locale; phone?: { href: string; text: string } }

const start: FormState = { status: 'idle', errors: [] }

export function ConsultationForm({ locale, phone }: Props) {
  const { form: t } = getDictionary(locale)
  const [state, action, pending] = useActionState(sendConsultation, start)
  const [local, setLocal] = useState<FieldError[] | null>(null)
  const form = useRef<HTMLFormElement>(null)
  const result = useRef<HTMLDivElement>(null)
  const errors = local ?? state.errors

  // Move keyboard and screen reader users to the answer.
  useEffect(() => {
    if (state.status !== 'idle') result.current?.focus()
  }, [state])

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    // Sent by hand so that React does not empty the fields when something needs correcting.
    event.preventDefault()
    if (pending) return
    const data = new FormData(event.currentTarget)
    const found = readConsultation(data).errors
    setLocal(found.length ? found : null)
    if (found.length) {
      form.current?.querySelector<HTMLElement>(`[name="${found[0]}"]`)?.focus()
      return
    }
    startTransition(() => action(data))
  }

  if (state.status === 'sent') {
    return (
      <div ref={result} tabIndex={-1} role="status" className="border-2 border-green bg-field p-6 md:p-8">
        <h2 className="text-3xl text-green">{t.successTitle}</h2>
        <p className="mt-3 text-lg">{t.successBody}</p>
        {phone && (
          <a href={phone.href} className="mt-2 inline-block text-3xl font-semibold text-green hover:underline">
            {phone.text}
          </a>
        )}
      </div>
    )
  }

  const props = (name: FieldError, hint?: boolean) => ({
    id: `f-${name}`,
    name,
    'aria-invalid': errors.includes(name) || undefined,
    'aria-describedby':
      [errors.includes(name) && `f-${name}-error`, hint && `f-${name}-hint`].filter(Boolean).join(' ') || undefined,
  })
  const field = (name: FieldError, label: string, control: ReactNode, options: { hint?: string; optional?: boolean } = {}) => (
    <div>
      <label htmlFor={`f-${name}`} className="font-semibold">
        {label} {options.optional && <span className="font-normal">{t.optional}</span>}
      </label>
      <div className="mt-1.5">{control}</div>
      {options.hint && (
        <p id={`f-${name}-hint`} className="mt-1 text-sm">
          {options.hint}
        </p>
      )}
      <Problem name={name} errors={errors} text={t.errors[name]} />
    </div>
  )
  const banner =
    errors.length > 0
      ? t.fixErrors
      : state.status === 'limited'
        ? t.rateLimited
        : state.status === 'failed'
          ? t.failed
          : null

  return (
    <form ref={form} action={action} onSubmit={onSubmit} noValidate className="grid gap-6">
      <div>
        <h2 className="text-3xl text-green">{t.title}</h2>
        <p className="mt-3 flex items-start gap-3">
          <span className="mt-0.5 text-file">
            <LockIcon />
          </span>
          {t.warning}
        </p>
      </div>

      <div ref={result} tabIndex={-1} role="alert" className="outline-none empty:hidden">
        {banner && (
          <p className="border-2 border-file bg-field p-4 font-semibold">
            {banner}{' '}
            {phone && state.status !== 'invalid' && errors.length === 0 && (
              <a href={phone.href} className="link whitespace-nowrap">
                {phone.text}
              </a>
            )}
          </p>
        )}
      </div>

      <input type="hidden" name="locale" value={locale} />
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {field('name', t.name, <input {...props('name')} type="text" autoComplete="name" maxLength={120} required className="field" />)}
        {field(
          'phone',
          t.phone,
          <input
            {...props('phone', true)}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={24}
            required
            className="field"
          />,
          { hint: t.phoneHint },
        )}
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {field(
          'matterType',
          t.matterType,
          <select {...props('matterType')} defaultValue="" required className="field">
            <option value="" disabled>
              {t.choose}
            </option>
            {matterValues.map((value) => (
              <option key={value} value={value}>
                {t.matters[value]}
              </option>
            ))}
          </select>,
        )}
        {field(
          'email',
          t.email,
          <input {...props('email')} type="email" autoComplete="email" maxLength={200} className="field" />,
          { optional: true },
        )}
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {field(
          'preferredDate',
          t.preferredDate,
          <input {...props('preferredDate')} type="date" min={today()} suppressHydrationWarning className="field" />,
          { optional: true },
        )}
        <div>
          <label htmlFor="f-preferredTime" className="font-semibold">
            {t.preferredTime}
          </label>
          <select id="f-preferredTime" name="preferredTime" defaultValue="any" className="field mt-1.5">
            {timeValues.map((value) => (
              <option key={value} value={value}>
                {t.times[value]}
              </option>
            ))}
          </select>
        </div>
      </div>
      {field('message', t.message, <textarea {...props('message', true)} rows={4} maxLength={1000} className="field" />, {
        hint: t.messageHint,
        optional: true,
      })}
      <label className="flex min-h-11 cursor-pointer items-center gap-3">
        <input type="checkbox" name="urgent" className="size-6 shrink-0 accent-green" />
        {t.urgent}
      </label>
      <div>
        <label className="flex min-h-11 cursor-pointer items-start gap-3">
          <input {...props('consent')} type="checkbox" required className="mt-0.5 size-6 shrink-0 accent-green" />
          <span>{t.consent}</span>
        </label>
        <Problem name="consent" errors={errors} text={t.errors.consent} />
      </div>
      <button type="submit" aria-disabled={pending} className="button button-solid w-full sm:w-auto sm:justify-self-start">
        {pending ? t.sending : t.submit}
      </button>
    </form>
  )
}

function Problem({ name, errors, text }: { name: FieldError; errors: FieldError[]; text: string }) {
  if (!errors.includes(name)) return null
  return (
    <p id={`f-${name}-error`} className="mt-1.5 font-semibold text-file">
      {text}
    </p>
  )
}
