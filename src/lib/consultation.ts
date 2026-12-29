export const matterValues = [
  'criminal-trial',
  'criminal-appeal',
  'writ',
  'tribunal',
  'digital-evidence',
  'other',
] as const
export type Matter = (typeof matterValues)[number]

export const timeValues = ['any', 'morning', 'afternoon', 'evening'] as const
export type PreferredTime = (typeof timeValues)[number]

export type ConsultationInput = {
  name: string
  phone: string
  email?: string
  matterType: Matter
  preferredDate?: string
  preferredTime: PreferredTime
  message?: string
  urgent: boolean
  consent: true
}

export type FieldError = 'name' | 'phone' | 'email' | 'matterType' | 'preferredDate' | 'message' | 'consent'

export type FormState = {
  status: 'idle' | 'invalid' | 'limited' | 'failed' | 'sent'
  errors: FieldError[]
}

/** Accepts 01712-345678, +880 1712 345678 and Bangla digits. Returns 01712345678, or null. */
export const normalisePhone = (value: string): string | null => {
  const digits = value
    .replace(/[০-৯]/g, (digit) => String(digit.charCodeAt(0) - 0x09e6))
    .replace(/[\s().-]/g, '')
    .replace(/^(\+|00)?880?(?=01)/, '')
  return /^01[3-9]\d{8}$/.test(digits) ? digits : null
}

/** Today in Dhaka as YYYY-MM-DD. */
export const today = (now = new Date()): string =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(now)

const isRealDate = (value: string): boolean => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value)
}

type Result = { data: ConsultationInput; errors: [] } | { data: null; errors: FieldError[] }

/** One set of rules for the browser and the server. */
export const readConsultation = (form: FormData, now = new Date()): Result => {
  const text = (name: string) => String(form.get(name) ?? '').trim()
  const errors: FieldError[] = []

  const name = text('name')
  if (name.length < 2 || name.length > 120) errors.push('name')

  const phone = normalisePhone(text('phone'))
  if (!phone) errors.push('phone')

  const email = text('email')
  if (email && (email.length > 200 || !/^[^\s@<>,;:"']+@[^\s@<>,;:"']+\.[^\s@<>,;:"']{2,}$/.test(email))) {
    errors.push('email')
  }

  const matterType = matterValues.find((value) => value === text('matterType'))
  if (!matterType) errors.push('matterType')

  const preferredDate = text('preferredDate')
  if (preferredDate && (!isRealDate(preferredDate) || preferredDate < today(now))) errors.push('preferredDate')

  const message = text('message').replace(/\r\n/g, '\n')
  if (message.length > 1000) errors.push('message')

  if (form.get('consent') !== 'on') errors.push('consent')

  if (errors.length || !phone || !matterType) return { data: null, errors }
  return {
    errors: [],
    data: {
      name,
      phone,
      email: email || undefined,
      matterType,
      preferredDate: preferredDate || undefined,
      preferredTime: timeValues.find((value) => value === text('preferredTime')) ?? 'any',
      message: message || undefined,
      urgent: form.get('urgent') === 'on',
      consent: true,
    },
  }
}
