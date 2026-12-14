import type { Metadata } from 'next'

import { getPayloadClient, mediaUrl } from '@/lib/payload'
import type { Partner } from '@/payload-types'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Partners' }

const CATEGORY: Record<Partner['category'], string> = {
  'mobile-money': 'Mobile money',
  bank: 'Bank',
  technology: 'Payment technology',
  government: 'Government',
  other: 'Partner',
}

const host = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return null
  }
}

export default async function PartnersPage() {
  const payload = await getPayloadClient()
  const partners = await payload.find({
    collection: 'partners',
    limit: 100,
    depth: 1,
    overrideAccess: false,
    sort: 'displayOrder',
  })

  return (
    <>
      <section className="page-head on-cover">
        <div className="wrap">
          <h1>The partners behind every payment.</h1>
          <p>The organisations that carry Smartfees payments from parents to schools.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          {partners.docs.length === 0 ? (
            <p className="directory-empty">Partner profiles are coming soon.</p>
          ) : (
            <ul className="partner-grid">
              {partners.docs.map((p) => {
                const logo = mediaUrl(p.logo, 'card')
                const site = p.website ? host(p.website) : null
                return (
                  <li className="partner-card" key={p.id}>
                    <div className="partner-logo">
                      {logo ? <img src={logo} alt={`${p.name} logo`} loading="lazy" /> : <span>{p.name}</span>}
                    </div>
                    <div className="partner-body">
                      <span className="partner-tag">{CATEGORY[p.category]}</span>
                      <h2>{p.name}</h2>
                      {p.description && <p>{p.description}</p>}
                      {p.website && (
                        <a className="arrow-link" href={p.website} rel="noopener">
                          Visit {p.name}
                          {site && <span className="visually-hidden"> ({site})</span>}
                        </a>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </section>
    </>
  )
}
