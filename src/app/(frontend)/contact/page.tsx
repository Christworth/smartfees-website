import type { Metadata } from 'next'

import { EnquiryForm } from '@/components/EnquiryForm'

export const metadata: Metadata = { title: 'Contact' }

export default function ContactPage() {
  return (
    <>
      <section className="page-head on-cover">
        <div className="wrap">
          <h1>Talk to the Smartfees team.</h1>
          <p>Questions from schools, parents or partners. We reply by phone or email.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap" style={{ maxWidth: 760 }}>
          <EnquiryForm type="contact" serial="000003" />
        </div>
      </section>
    </>
  )
}
