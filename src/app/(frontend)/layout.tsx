import '@fontsource/schibsted-grotesk/400.css'
import '@fontsource/schibsted-grotesk/500.css'
import '@fontsource/schibsted-grotesk/700.css'
import '@fontsource/schibsted-grotesk/800.css'
import '@fontsource/spline-sans-mono/500.css'
import type { Metadata, Viewport } from 'next'
import Link from 'next/link'
import React from 'react'

import { ContactList } from '@/components/ContactList'
import { MainNav } from '@/components/MainNav'
import { contactGroups } from '@/lib/contacts'
import { getPayloadClient } from '@/lib/payload'
import './styles.css'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SERVER_URL || 'https://smartfees.mw'),
  title: { default: 'Smartfees | School fees, receipted and filed', template: '%s | Smartfees' },
  description:
    'Parents in Malawi pay school fees with Airtel Money, TNM Mpamba or the bank. Smartfees writes the receipt and files it under the right learner.',
  icons: { icon: '/favicon.png' },
}

export const viewport: Viewport = { themeColor: '#0229aa' }

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const payload = await getPayloadClient()
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  const year = new Date().getFullYear()

  return (
    <html lang="en-MW">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="site-header on-cover">
          <div className="wrap header-inner">
            <Link href="/" className="brand" aria-label="Smartfees home">
              <img src="/logo-mark-white.png" alt="" width={34} height={34} />
              <span>Smartfees</span>
            </Link>
            <MainNav />
            <Link href="/download" className="button header-cta">
              Get the app
            </Link>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <div className="footer-grid">
              <div>
                <Link href="/" className="brand" aria-label="Smartfees home">
                  <img src="/logo-mark-white.png" alt="" width={30} height={30} />
                  <span>Smartfees</span>
                </Link>
                <p style={{ marginTop: 14 }}>
                  A product of{' '}
                  <a href="https://smarttechnologies.tech" rel="noopener">
                    Smart Technologies Ltd
                  </a>
                  , Malawi.
                </p>
                <p>Smartfees will never ask for your PIN.</p>
              </div>
              <div>
                <ul>
                  <li>
                    <Link href="/for-schools">For schools</Link>
                  </li>
                  <li>
                    <Link href="/for-parents">For parents</Link>
                  </li>
                  <li>
                    <Link href="/schools">Schools on Smartfees</Link>
                  </li>
                  <li>
                    <Link href="/stories">Stories</Link>
                  </li>
                  <li>
                    <Link href="/promotions">Promotions</Link>
                  </li>
                  <li>
                    <Link href="/about">About</Link>
                  </li>
                </ul>
              </div>
              <div>
                <ContactList groups={contactGroups(settings)} variant="footer" />
                <ul style={{ marginTop: 16 }}>
                  {settings.phone && (
                    <li>
                      <a href={`tel:${settings.phone.replace(/\s/g, '')}`}>{settings.phone}</a>
                    </li>
                  )}
                  {settings.whatsapp && (
                    <li>
                      <a href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`}>WhatsApp</a>
                    </li>
                  )}
                  {settings.socialLinks?.map((s) => (
                    <li key={s.id}>
                      <a href={s.url} rel="noopener">
                        {s.platform}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="footer-legal">
              © {year} Smart Technologies Ltd · <Link href="/privacy">Privacy notice</Link> ·{' '}
              <Link href="/terms">Terms of use</Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
