import type { Metadata } from 'next'

import { EnquiryForm } from '@/components/EnquiryForm'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'For schools' }

export default async function ForSchoolsPage() {
  const payload = await getPayloadClient()
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  const faqs = settings.faqs?.filter((f) => f.audience === 'schools') ?? []

  return (
    <>
      <section className="section">
        <div className="wrap">
          <h1>Collect fees on time, with less cash to handle</h1>
          <p className="muted">
            Parents pay from their phones. You see every payment as it lands, matched to the right
            learner, with reports ready for reconciliation.
          </p>
          {/* Benefit sections and onboarding steps are written in the design phase. */}
        </div>
      </section>
      {faqs.length > 0 && (
        <section className="section section-soft">
          <div className="wrap">
            <h2>Questions schools ask</h2>
            {faqs.map((f) => (
              <details key={f.id}>
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}
      <section className="section" id="demo">
        <div className="wrap">
          <h2>Request a demo</h2>
          <EnquiryForm type="demo" />
        </div>
      </section>
    </>
  )
}
