import type { Metadata } from 'next'
import Link from 'next/link'

import { PromoBanner } from '@/components/PromoBanner'
import { getPayloadClient } from '@/lib/payload'
import { activePromotions } from '@/lib/promotions'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'For parents' }

const steps = [
  { title: 'Check your school', text: 'Find your child’s school on the Smartfees register.' },
  { title: 'Pay from your phone', text: 'Use Airtel Money, TNM Mpamba or your bank, with your child’s details.' },
  { title: 'Keep your receipt', text: 'You get a numbered receipt at once. The school sees the payment too.' },
]

export default async function ForParentsPage() {
  const payload = await getPayloadClient()
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  const faqs = settings.faqs?.filter((f) => f.audience === 'parents') ?? []
  const [promotion] = await activePromotions()

  return (
    <>
      <section className="page-head on-cover">
        <div className="wrap">
          <h1>Pay school fees from your phone.</h1>
          <p>No queue at the bank, no slip to carry to school. Smartfees will never ask for your PIN.</p>
        </div>
      </section>

      {promotion && <PromoBanner promotion={promotion} />}

      <section className="section section-yellow">
        <div className="wrap">
          <h2 className="visually-hidden">How to pay</h2>
          <ol className="stubs" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {steps.map((s) => (
              <li className="stub" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="actions" style={{ marginTop: 48 }}>
            <Link className="button" href="/schools">Find your school</Link>
            <Link className="button button-line" href="/download">Get the app</Link>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="section section-leaf">
          <div className="wrap two-col">
            <h2>Questions parents ask</h2>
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
