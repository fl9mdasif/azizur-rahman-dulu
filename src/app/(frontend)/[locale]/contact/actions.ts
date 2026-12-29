'use server'

import config from '@payload-config'
import { createHmac } from 'crypto'
import { headers } from 'next/headers'
import { getPayload, type Payload, type Where } from 'payload'

import { type ConsultationInput, type FormState, readConsultation } from '@/lib/consultation'
import { defaultLocale, isLocale } from '@/lib/i18n'
import { siteUrl } from '@/lib/site'

const HOUR = 60 * 60 * 1000
/** Requests accepted per hour: from one number, from one connection, and in total. */
const limits = { phone: 3, sender: 5, total: 60 }

const senderHash = async () => {
  const list = await headers()
  const address = list.get('x-forwarded-for')?.split(',')[0]?.trim() || list.get('x-real-ip') || 'unknown'
  return createHmac('sha256', process.env.PAYLOAD_SECRET || '').update(address).digest('hex')
}

const isLimited = async (payload: Payload, phone: string, sender: string) => {
  const since: Where = { createdAt: { greater_than: new Date(Date.now() - HOUR).toISOString() } }
  const count = async (where: Where) =>
    (await payload.count({ collection: 'consultation-requests', where: { and: [since, where] } })).totalDocs
  const [samePhone, sameSender, total] = await Promise.all([
    count({ phone: { equals: phone } }),
    count({ senderHash: { equals: sender } }),
    count({}),
  ])
  return samePhone >= limits.phone || sameSender >= limits.sender || total >= limits.total
}

/** Tells the chamber. The request is already saved, so a mail problem is only logged. */
const notify = async (payload: Payload, data: ConsultationInput, id: string) => {
  try {
    const { notificationEmail } = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
    if (!process.env.SMTP_HOST || !notificationEmail) return
    await payload.sendEmail({
      to: notificationEmail,
      subject: `${data.urgent ? 'জরুরি: ' : ''}নতুন পরামর্শের অনুরোধ`,
      // The details stay in the admin panel. Email is not a safe place for them.
      text: [
        `নাম: ${data.name}`,
        `ফোন: ${data.phone}`,
        data.preferredDate ? `তারিখ: ${data.preferredDate}` : '',
        '',
        `বিস্তারিত: ${siteUrl}/admin/collections/consultation-requests/${id}`,
      ].join('\n'),
    })
  } catch (err) {
    payload.logger.error({ err, msg: 'Consultation request saved, but the email was not sent' })
  }
}

export async function sendConsultation(_previous: FormState, form: FormData): Promise<FormState> {
  // People never see this field. Bots that fill it in are told all is well and nothing is saved.
  if (String(form.get('website') ?? '')) return { status: 'sent', errors: [] }

  const { data, errors } = readConsultation(form)
  if (!data) return { status: 'invalid', errors }

  try {
    const payload = await getPayload({ config })
    const sender = await senderHash()
    if (await isLimited(payload, data.phone, sender)) return { status: 'limited', errors: [] }

    const language = String(form.get('locale') ?? '')
    const saved = await payload.create({
      collection: 'consultation-requests',
      data: {
        ...data,
        // Noon in Dhaka, so the day stays the same in every time zone nearby.
        preferredDate: data.preferredDate ? `${data.preferredDate}T06:00:00.000Z` : undefined,
        status: 'new',
        locale: isLocale(language) ? language : defaultLocale,
        senderHash: sender,
      },
    })
    await notify(payload, data, String(saved.id))
    return { status: 'sent', errors: [] }
  } catch (err) {
    console.error('Consultation request could not be saved', err instanceof Error ? err.message : err)
    return { status: 'failed', errors: [] }
  }
}
