import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Privacy and terms' }

export default function PrivacyPage() {
  return (
    <>
      <section className="page-head on-cover">
        <div className="wrap">
          <h1>Privacy and terms</h1>
        </div>
      </section>
      <section className="section section-leaf">
        <div className="wrap prose">
          <p>
            The Smartfees privacy notice and terms of use will be published here once approved by Smart
            Technologies Ltd&apos;s legal adviser.
          </p>
        </div>
      </section>
    </>
  )
}
