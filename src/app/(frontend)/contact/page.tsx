import type { Metadata } from 'next'

import { ContactList } from '@/components/ContactList'
import { EnquiryForm } from '@/components/EnquiryForm'
import { contactGroups } from '@/lib/contacts'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Contact' }

export default async function ContactPage() {
  const payload = await getPayloadClient()
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })

  return (
    <>
      <section className="page-head on-cover">
        <div className="wrap">
          <h1>Talk to the Smartfees team.</h1>
          <p>Questions from schools, parents or partners. Email the right team, or send us a message here.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap two-col">
          <div>
            <h2 style={{ fontSize: '1.6rem', marginBottom: 20 }}>Email us</h2>
            <ContactList groups={contactGroups(settings)} />
            {settings.phone && (
              <p style={{ marginTop: 24 }}>
                Phone: <a href={`tel:${settings.phone.replace(/\s/g, '')}`}>{settings.phone}</a>
              </p>
            )}
          </div>
          <EnquiryForm type="contact" serial="000003" />
        </div>
      </section>
    </>
  )
}
