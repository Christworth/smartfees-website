import type { Metadata } from 'next'

import { EnquiryForm } from '@/components/EnquiryForm'
import { LearnerRecord } from '@/components/LearnerRecord'
import { contactGroups } from '@/lib/contacts'
import { activePromotions } from '@/lib/promotions'
import Link from 'next/link'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'For schools' }

export default async function ForSchoolsPage() {
  const payload = await getPayloadClient()
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  const faqs = settings.faqs?.filter((f) => f.audience === 'schools') ?? []
  const onboarding = contactGroups(settings).find((g) => g.purpose === 'onboarding')
  const [promotion] = await activePromotions()

  return (
    <>
      <section className="page-head on-cover">
        <div className="wrap">
          <h1>Collect fees on time, with less cash to handle.</h1>
          <p>
            Parents pay from their phones. You see every payment as it lands, filed under the right
            learner, with reports ready for the end of term.
          </p>
        </div>
      </section>

      <section className="section section-leaf">
        <div className="wrap record-grid">
          <LearnerRecord />
          <div className="points">
            <h2 className="visually-hidden">Why schools use Smartfees</h2>
            <div className="point">
              <h3>Less cash on the premises</h3>
              <p>Payments go straight from the parent&apos;s phone or bank to the school&apos;s account.</p>
            </div>
            <div className="point">
              <h3>No more matching slips by hand</h3>
              <p>Every payment arrives with a numbered receipt, already filed under the learner it is for.</p>
            </div>
            <div className="point">
              <h3>Reports when you need them</h3>
              <p>Balances by class and learner, and payment lists for reconciliation, whenever you ask.</p>
            </div>
            <div className="point">
              <h3>Set up for you</h3>
              <p>We load your classes, learners and fee structure, and train your bursar.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="demo">
        <div className="wrap two-col">
          <div className="section-head">
            <h2>Request a demo</h2>
            <p>Tell us about your school. We will call to arrange a visit or a video call at a time that suits you.</p>
            {promotion && (
              <p className="promo-inline">
                <strong>{promotion.title}:</strong> parents at schools on Smartfees can win up to{' '}
                {promotion.maxPercent ?? 20}% off Term 2 tuition.{' '}
                <Link href={`/promotions#${promotion.slug}`}>How it works</Link>
              </p>
            )}
            {onboarding && (
              <p>
                Prefer email? Write to{' '}
                {onboarding.emails.map((e, i) => (
                  <span key={e}>
                    {i > 0 && ' or '}
                    <a href={`mailto:${e}`}>{e}</a>
                  </span>
                ))}
                .
              </p>
            )}
          </div>
          <EnquiryForm type="demo" serial="000002" />
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="section section-yellow">
          <div className="wrap two-col">
            <h2>Questions schools ask</h2>
            <div className="faq">
              {faqs.map((f) => (
                <details key={f.id}>
                  <summary>{f.question}</summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
