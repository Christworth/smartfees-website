import type { Metadata } from 'next'

import { getPayloadClient, mediaUrl } from '@/lib/payload'
import type { Partner } from '@/payload-types'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Partners' }

const groups: { value: Partner['category']; label: string }[] = [
  { value: 'mobile-money', label: 'Mobile money' },
  { value: 'bank', label: 'Banks' },
  { value: 'technology', label: 'Technology' },
  { value: 'government', label: 'Government' },
  { value: 'other', label: 'Other partners' },
]

export default async function PartnersPage() {
  const payload = await getPayloadClient()
  const partners = await payload.find({ collection: 'partners', limit: 100, depth: 1, overrideAccess: false })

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
          {partners.docs.length === 0 && (
            <p style={{ fontSize: '1.15rem', color: 'var(--muted)' }}>Partner profiles are coming soon.</p>
          )}
          {groups.map((g) => {
            const items = partners.docs.filter((p) => p.category === g.value)
            if (!items.length) return null
            return (
              <div key={g.value} style={{ marginBottom: 56 }}>
                <h2 style={{ fontSize: '1.6rem', marginBottom: 20 }}>{g.label}</h2>
                <div className="receipts">
                  {items.map((p) => {
                    const logo = mediaUrl(p.logo, 'card')
                    return (
                      <div className="receipt-card" key={p.id}>
                        <div style={{ display: 'grid', placeItems: 'center', height: 140, padding: 24, borderBottom: '2px dotted var(--rule)' }}>
                          {logo ? <img src={logo} alt={p.name} style={{ maxHeight: 80, width: 'auto', border: 0, aspectRatio: 'auto' }} /> : <strong style={{ fontSize: '1.4rem' }}>{p.name}</strong>}
                        </div>
                        <div className="body">
                          <h3>{p.name}</h3>
                          {p.description && <p>{p.description}</p>}
                          {p.website && <a href={p.website} rel="noopener">Visit website</a>}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
