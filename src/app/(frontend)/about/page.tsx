import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'About' }

export default function AboutPage() {
  return (
    <section className="section">
      <div className="wrap prose">
        <h1>About Smartfees</h1>
        <p>
          Smartfees is a product of Smart Technologies Ltd, a Malawian digital solutions company. It
          connects schools and parents through the payment channels Malawians already use.
        </p>
        {/* Mission, team and company details are written in the design phase. */}
      </div>
    </section>
  )
}
