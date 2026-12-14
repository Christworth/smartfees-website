import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import { getPayloadClient } from '@/lib/payload'
import './styles.css'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SERVER_URL || 'https://smartfees.mw'),
  title: { default: 'Smartfees | School fees, paid from your phone', template: '%s | Smartfees' },
  description:
    'Smartfees lets parents in Malawi pay school fees with mobile money or bank, and gives schools one clear view of every payment.',
  icons: { icon: '/favicon.png' },
}

const nav = [
  { href: '/for-schools', label: 'For schools' },
  { href: '/for-parents', label: 'For parents' },
  { href: '/schools', label: 'Schools' },
  { href: '/partners', label: 'Partners' },
  { href: '/stories', label: 'Stories' },
  { href: '/contact', label: 'Contact' },
]

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const payload = await getPayloadClient()
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })

  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="site-header">
          <div className="wrap header-inner">
            <Link href="/" className="brand" aria-label="Smartfees home">
              <img src="/logo.png" alt="" width={32} height={32} />
              <span>Smartfees</span>
            </Link>
            <nav aria-label="Main">
              <ul>
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <Link href="/download" className="button button-small">
              Get the app
            </Link>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-inner">
            <div>
              <p className="footer-brand">Smartfees</p>
              <p>
                A product of{' '}
                <a href="https://smarttechnologies.mw" rel="noopener">
                  Smart Technologies Ltd
                </a>
              </p>
              <p className="muted">Smartfees will never ask for your PIN.</p>
            </div>
            <div>
              {settings.phone && <p>Phone: {settings.phone}</p>}
              {settings.email && (
                <p>
                  Email: <a href={`mailto:${settings.email}`}>{settings.email}</a>
                </p>
              )}
              {settings.whatsapp && (
                <p>
                  <a href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`}>WhatsApp us</a>
                </p>
              )}
            </div>
            <div>
              <ul className="footer-links">
                <li>
                  <Link href="/about">About</Link>
                </li>
                <li>
                  <Link href="/privacy">Privacy and terms</Link>
                </li>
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
        </footer>
      </body>
    </html>
  )
}
