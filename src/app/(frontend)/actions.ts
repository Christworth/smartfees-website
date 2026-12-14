'use server'

import { getPayloadClient } from '@/lib/payload'

export type EnquiryState = { ok: boolean; message: string } | null

const text = (form: FormData, key: string, max = 500) =>
  String(form.get(key) ?? '')
    .trim()
    .slice(0, max)

export async function submitEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  // Honeypot: real people never fill this hidden field.
  if (text(form, 'website')) return { ok: true, message: 'Thank you.' }

  const type = text(form, 'type') === 'demo' ? 'demo' : 'contact'
  const name = text(form, 'name', 120)
  const phone = text(form, 'phone', 40)
  const email = text(form, 'email', 160)

  if (!name || (!phone && !email)) {
    return { ok: false, message: 'Please give your name and a phone number or email.' }
  }

  const payload = await getPayloadClient()
  await payload.create({
    collection: 'enquiries',
    data: {
      type,
      name,
      phone,
      email: email || undefined,
      organisation: text(form, 'organisation', 160),
      role: text(form, 'role', 120),
      district: text(form, 'district', 80),
      message: text(form, 'message', 3000),
    },
  })

  return {
    ok: true,
    message:
      type === 'demo'
        ? 'Thank you. Our team will call you to arrange a demo.'
        : 'Thank you. We will get back to you soon.',
  }
}
