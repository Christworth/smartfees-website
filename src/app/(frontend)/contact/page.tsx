import type { Metadata } from 'next'

import { EnquiryForm } from '@/components/EnquiryForm'

export const metadata: Metadata = { title: 'Contact' }

export default function ContactPage() {
  return (
    <section className="section">
      <div className="wrap">
        <h1>Contact us</h1>
        <p className="muted">Questions about Smartfees? Send us a message and we will reply.</p>
        <EnquiryForm type="contact" />
      </div>
    </section>
  )
}
