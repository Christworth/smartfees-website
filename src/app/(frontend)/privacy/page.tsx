import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Privacy and terms' }

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="wrap prose">
        <h1>Privacy and terms</h1>
        <p className="muted">
          This page will hold the Smartfees privacy notice and terms of use, once approved by Smart
          Technologies Ltd&apos;s legal adviser.
        </p>
      </div>
    </section>
  )
}
