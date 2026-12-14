import type { SiteSetting } from '@/payload-types'

export type ContactPurpose = 'onboarding' | 'technical' | 'general'

/** Used until staff enter their own list under Site settings → Contact. */
export const DEFAULT_CONTACTS: { purpose: ContactPurpose; email: string }[] = [
  { purpose: 'onboarding', email: 'info@smarttechnologies.tech' },
  { purpose: 'onboarding', email: 'praise.lungu@smarttechnologies.tech' },
  { purpose: 'technical', email: 'smartfees@smarttechnologies.tech' },
  { purpose: 'technical', email: 'smartfees@esl.mw' },
]

export const PURPOSE_LABEL: Record<ContactPurpose, string> = {
  onboarding: 'Onboarding enquiries',
  technical: 'Technical contact',
  general: 'General enquiries',
}

const ORDER: ContactPurpose[] = ['onboarding', 'technical', 'general']

export function contactGroups(settings: Pick<SiteSetting, 'contacts'>) {
  const rows = settings.contacts?.length
    ? settings.contacts.map((c) => ({ purpose: c.purpose as ContactPurpose, email: c.email }))
    : DEFAULT_CONTACTS
  return ORDER.map((purpose) => ({
    purpose,
    label: PURPOSE_LABEL[purpose],
    emails: rows.filter((r) => r.purpose === purpose).map((r) => r.email.toLowerCase()),
  })).filter((g) => g.emails.length > 0)
}
