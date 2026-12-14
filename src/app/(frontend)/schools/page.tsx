import type { Metadata } from 'next'
import type { Where } from 'payload'

import { Closing } from '@/components/Closing'
import { SchoolRegister } from '@/components/SchoolRegister'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Schools on Smartfees' }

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
    limit: 300,
    depth: 1,
    overrideAccess: false,
  })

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
          <form className="fill search-bar" method="get" role="search">
            <label>
              School or district
              <input type="search" name="q" defaultValue={q} placeholder="e.g. Lilongwe" />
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
            <button className="button" type="submit">Search</button>
          </form>
          <SchoolRegister
            schools={schools.docs}
            empty={q || region ? 'No school matches that search yet.' : 'The first schools are being set up now.'}
          />
        </div>
      </section>
      <Closing />
    </>
  )
}
