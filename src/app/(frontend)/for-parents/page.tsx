import type { Metadata } from 'next'
import Link from 'next/link'

import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'For parents' }

export default async function ForParentsPage() {
  const payload = await getPayloadClient()
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  const faqs = settings.faqs?.filter((f) => f.audience === 'parents') ?? []

  return (
    <>
      <section className="section">
        <div className="wrap">
          <h1>Pay school fees from your phone</h1>
          <p className="muted">
            If your child&apos;s school uses Smartfees, you can pay with mobile money or your bank and
            get a receipt straight away. Smartfees will never ask for your PIN.
          </p>
          <p>
            <Link href="/schools">Check if your school uses Smartfees</Link>
          </p>
          <Link className="button" href="/download">
            Download the app
          </Link>
        </div>
      </section>
      {faqs.length > 0 && (
        <section className="section section-soft">
          <div className="wrap">
            <h2>Questions parents ask</h2>
            {faqs.map((f) => (
              <details key={f.id}>
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
