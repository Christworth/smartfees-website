import type { Metadata } from 'next'

import { getPayloadClient, mediaUrl } from '@/lib/payload'
import type { Where } from 'payload'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Schools using Smartfees' }

type Props = { searchParams: Promise<{ q?: string; region?: string }> }

export default async function SchoolsPage({ searchParams }: Props) {
  const { q, region } = await searchParams
  const payload = await getPayloadClient()

  const and: Where[] = []
  if (q) and.push({ or: [{ name: { like: q } }, { district: { like: q } }] })
  if (region) and.push({ region: { equals: region } })

  const schools = await payload.find({
    collection: 'schools',
    where: and.length ? { and } : undefined,
    sort: 'name',
    limit: 200,
    depth: 1,
    overrideAccess: false,
  })

  return (
    <section className="section">
      <div className="wrap">
        <h1>Schools using Smartfees</h1>
        <form className="stack" method="get" role="search" style={{ marginBottom: 32 }}>
          <label>
            Search by school or district
            <input type="search" name="q" defaultValue={q} />
          </label>
          <label>
            Region
            <select name="region" defaultValue={region || ''}>
              <option value="">All regions</option>
              <option>Northern</option>
              <option>Central</option>
              <option>Southern</option>
            </select>
          </label>
          <button className="button" type="submit">
            Search
          </button>
        </form>

        {schools.docs.length === 0 ? (
          <p className="muted">No schools match yet.</p>
        ) : (
          <div className="grid">
            {schools.docs.map((s) => {
              const logo = mediaUrl(s.logo, 'thumbnail')
              return (
                <div className="card" key={s.id}>
                  {logo && (
                    <div className="logo-tile">
                      <img src={logo} alt="" loading="lazy" />
                    </div>
                  )}
                  <div className="card-body">
                    <h3>{s.name}</h3>
                    <p className="muted">
                      {s.district}
                      {s.region ? `, ${s.region} Region` : ''}
                    </p>
                    <span className={`badge ${s.status === 'live' ? 'badge-live' : ''}`}>
                      {s.status === 'live' ? 'Live' : 'Onboarding'}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
