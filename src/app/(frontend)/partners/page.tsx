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
  const partners = await payload.find({
    collection: 'partners',
    limit: 100,
    depth: 1,
    overrideAccess: false,
  })

  return (
    <section className="section">
      <div className="wrap">
        <h1>Partners</h1>
        <p className="muted">The organisations that make Smartfees payments possible.</p>
        {partners.docs.length === 0 && <p className="muted">Partner profiles are coming soon.</p>}
        {groups.map((g) => {
          const items = partners.docs.filter((p) => p.category === g.value)
          if (!items.length) return null
          return (
            <div key={g.value} style={{ marginTop: 40 }}>
              <h2>{g.label}</h2>
              <div className="grid">
                {items.map((p) => {
                  const logo = mediaUrl(p.logo, 'thumbnail')
                  return (
                    <div className="card" key={p.id}>
                      <div className="logo-tile">
                        {logo ? <img src={logo} alt={p.name} loading="lazy" /> : <strong>{p.name}</strong>}
                      </div>
                      <div className="card-body">
                        <h3>{p.name}</h3>
                        {p.description && <p className="muted">{p.description}</p>}
                        {p.website && (
                          <a href={p.website} rel="noopener">
                            Visit website
                          </a>
                        )}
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
  )
}
