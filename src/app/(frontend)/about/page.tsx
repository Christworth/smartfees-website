import type { Metadata } from 'next'

import { Closing } from '@/components/Closing'

export const metadata: Metadata = { title: 'About' }

export default function AboutPage() {
  return (
    <>
      <section className="page-head on-cover">
        <div className="wrap">
          <h1>Made in Malawi, for Malawian schools.</h1>
          <p>Smartfees is a product of Smart Technologies Ltd.</p>
        </div>
      </section>
      <section className="section section-leaf">
        <div className="wrap prose">
          <p>
            Smartfees connects schools and parents through the payment channels Malawians already use,
            and gives every school one clear record of who has paid.
          </p>
        </div>
      </section>
      <Closing />
    </>
  )
}
