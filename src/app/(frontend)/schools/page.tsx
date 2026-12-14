import type { Metadata } from 'next'
import Link from 'next/link'
import type { Where } from 'payload'

import { Closing } from '@/components/Closing'
import { SchoolDirectory, TYPE_LABEL } from '@/components/SchoolDirectory'
import { normalizeDistrict } from '@/lib/districts'
import { getPayloadClient } from '@/lib/payload'
import type { School } from '@/payload-types'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Schools on Smartfees' }

type Params = { q?: string; status?: string; type?: string }
type Props = { searchParams: Promise<Params> }

const STATUSES = [
  { value: '', label: 'All' },
  { value: 'live', label: 'Live' },
  { value: 'onboarding', label: 'Onboarding' },
]

/** Builds a /schools link that keeps the other filters. */
function href(current: Params, change: Partial<Params>) {
  const next = { ...current, ...change }
  const qs = new URLSearchParams()
  for (const [k, v] of Object.entries(next)) if (v) qs.set(k, v)
  const s = qs.toString()
  return s ? `/schools?${s}` : '/schools'
}

export default async function SchoolsPage({ searchParams }: Props) {
  const params = await searchParams
  const q = params.q?.trim() || ''
  const status = params.status === 'live' || params.status === 'onboarding' ? params.status : ''
  const type = params.type && params.type in TYPE_LABEL ? (params.type as NonNullable<School['schoolType']>) : ''
  const payload = await getPayloadClient()

  // All listed schools: used for the type buttons and the totals.
  const all = await payload.find({ collection: 'schools', limit: 1000, depth: 1, overrideAccess: false, sort: 'name' })

  const and: Where[] = []
  if (q) and.push({ or: [{ name: { like: q } }, { district: { like: q } }] })
  if (status) and.push({ status: { equals: status } })
  if (type) and.push({ schoolType: { equals: type } })
  const shown = and.length
    ? (await payload.find({ collection: 'schools', where: { and }, limit: 1000, depth: 1, overrideAccess: false, sort: 'name' })).docs
    : all.docs

  const typesPresent = (Object.keys(TYPE_LABEL) as NonNullable<School['schoolType']>[]).filter((t) =>
    all.docs.some((s) => s.schoolType === t),
  )
  const districtCount = new Set(shown.map((s) => normalizeDistrict(s.district) ?? s.district)).size
  const current: Params = { q, status, type }
  const filtered = Boolean(q || status || type)

  return (
    <>
      <section className="page-head on-cover">
        <div className="wrap">
          <h1>Is your school on Smartfees?</h1>
          <p>Schools already collecting fees with Smartfees, and schools being set up now.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <form className="fill directory-search" method="get" role="search">
            <label>
              Find a school or district
              <input type="search" name="q" defaultValue={q} placeholder="e.g. Broadway or Lilongwe" />
            </label>
            {status && <input type="hidden" name="status" value={status} />}
            {type && <input type="hidden" name="type" value={type} />}
            <button className="button" type="submit">
              Search
            </button>
          </form>

          <div className="filters">
            <nav className="chip-row" aria-label="Filter by status">
              {STATUSES.map((s) => (
                <Link
                  key={s.label}
                  className="chip"
                  href={href(current, { status: s.value })}
                  aria-current={status === s.value ? 'true' : undefined}
                >
                  {s.label}
                </Link>
              ))}
            </nav>
            {typesPresent.length > 1 && (
              <nav className="chip-row" aria-label="Filter by school type">
                <Link className="chip" href={href(current, { type: '' })} aria-current={!type ? 'true' : undefined}>
                  All types
                </Link>
                {typesPresent.map((t) => (
                  <Link key={t} className="chip" href={href(current, { type: t })} aria-current={type === t ? 'true' : undefined}>
                    {TYPE_LABEL[t]}
                  </Link>
                ))}
              </nav>
            )}
          </div>

          <p className="directory-count" role="status">
            {shown.length === 1 ? '1 school' : `${shown.length} schools`}
            {districtCount > 0 && ` in ${districtCount === 1 ? '1 district' : `${districtCount} districts`}`}
            {filtered && (
              <>
                {' · '}
                <Link href="/schools">Clear filters</Link>
              </>
            )}
          </p>

          <SchoolDirectory
            schools={shown}
            empty={filtered ? 'No school matches that search yet.' : 'The first schools are being set up now.'}
          />
        </div>
      </section>
      <Closing />
    </>
  )
}
