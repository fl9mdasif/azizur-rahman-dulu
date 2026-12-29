import assert from 'node:assert/strict'
import { test } from 'node:test'

import { normalisePhone, readConsultation } from './consultation'

// Late evening UTC is already the next day in Dhaka.
const now = new Date('2026-12-29T20:00:00Z')
const form = (changes: Record<string, string> = {}) => {
  const data = new FormData()
  const values = { name: 'Test Person', phone: '01712-345678', matterType: 'writ', consent: 'on', ...changes }
  for (const [key, value] of Object.entries(values)) data.set(key, value)
  return data
}
const errors = (changes: Record<string, string>) => readConsultation(form(changes), now).errors

test('accepts the ways people in Bangladesh write a mobile number', () => {
  for (const value of [
    '01712345678',
    '01712-345678',
    '+880 1712-345678',
    '8801712345678',
    '008801712345678',
    '+880 (0)1712 345678',
    '০১৭১২৩৪৫৬৭৮',
    '+৮৮০১৭১২৩৪৫৬৭৮',
  ]) {
    assert.equal(normalisePhone(value), '01712345678', value)
  }
})

test('rejects numbers that are not Bangladeshi mobiles', () => {
  for (const value of ['', '12345', '01212345678', '0171234567', '017123456789', '+441712345678', 'phone']) {
    assert.equal(normalisePhone(value), null, value)
  }
})

test('reads a complete request', () => {
  const { data } = readConsultation(form({ urgent: 'on', preferredDate: '2026-12-31', email: 'a@b.co' }), now)
  assert.equal(data?.phone, '01712345678')
  assert.equal(data?.urgent, true)
  assert.equal(data?.preferredTime, 'any')
})

test('names each field that needs correcting', () => {
  assert.deepEqual(errors({ name: ' ' }), ['name'])
  assert.deepEqual(errors({ email: 'nobody' }), ['email'])
  assert.deepEqual(errors({ matterType: 'made-up' }), ['matterType'])
  assert.deepEqual(errors({ message: 'x'.repeat(1001) }), ['message'])
  assert.deepEqual(errors({ consent: '' }), ['consent'])
})

test('allows today in Dhaka but no earlier or impossible date', () => {
  assert.deepEqual(errors({ preferredDate: '2026-12-30' }), [])
  assert.deepEqual(errors({ preferredDate: '2026-12-29' }), ['preferredDate'])
  assert.deepEqual(errors({ preferredDate: '2027-02-31' }), ['preferredDate'])
})
