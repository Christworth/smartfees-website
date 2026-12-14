import { LiveSymbol, OnboardingSymbol } from '@/components/SchoolMap'
import { normalizeDistrict, regionOf } from '@/lib/districts'
import { mediaUrl } from '@/lib/payload'
import type { School } from '@/payload-types'

export const TYPE_LABEL: Record<NonNullable<School['schoolType']>, string> = {
  kindergarten: 'Kindergarten',
  primary: 'Primary',
  secondary: 'Secondary',
  combined: 'Primary and secondary',
  tertiary: 'College',
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('')

/** Live first, then onboarding; alphabetical within each. */
const byStatusThenName = (a: School, b: School) =>
  (a.status === 'live' ? 0 : 1) - (b.status === 'live' ? 0 : 1) || a.name.localeCompare(b.name)

export function StatusMark({ status }: { status: School['status'] }) {
  const live = status === 'live'
  return (
    <span className={`status-mark ${live ? 'is-live' : 'is-onboarding'}`}>
      <svg width="18" height="18" viewBox="-11 -11 22 22" aria-hidden="true">
        {live ? <LiveSymbol x={0} y={0} /> : <OnboardingSymbol x={0} y={0} />}
      </svg>
      {live ? 'Live' : 'Onboarding'}
    </span>
  )
}

function SchoolCard({ school }: { school: School }) {
  const logo = mediaUrl(school.logo, 'card')
  return (
    <li className="school-card">
      <span className="school-logo" aria-hidden="true">
        {logo ? <img src={logo} alt="" loading="lazy" /> : <span className="school-initials">{initials(school.name)}</span>}
      </span>
      <div className="school-text">
        <h3>{school.name}</h3>
        {school.schoolType && <p className="school-type">{TYPE_LABEL[school.schoolType]}</p>}
        <StatusMark status={school.status} />
      </div>
    </li>
  )
}

/** Schools grouped by district, Live first. Districts with the most schools come first. */
export function SchoolDirectory({ schools, empty }: { schools: School[]; empty: string }) {
  if (schools.length === 0) return <p className="directory-empty">{empty}</p>

  const groups = new Map<string, School[]>()
  for (const s of schools) {
    const d = normalizeDistrict(s.district) ?? s.district
    groups.set(d, [...(groups.get(d) ?? []), s])
  }
  const ordered = [...groups.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]))

  return (
    <div className="directory">
      {ordered.map(([district, list]) => {
        const live = list.filter((s) => s.status === 'live').length
        const onboarding = list.length - live
        const region = regionOf(district)
        const id = `district-${district.toLowerCase().replace(/\s+/g, '-')}`
        return (
          <section key={district} className="district-group" aria-labelledby={id}>
            <header className="district-head">
              <h2 id={id}>
                {district}
                {region && <span className="district-region">{region} Region</span>}
              </h2>
              <p className="district-counts">
                {live > 0 && <span className="count-live">{live} live</span>}
                {onboarding > 0 && <span className="count-onboarding">{onboarding} onboarding</span>}
              </p>
            </header>
            <ul className="school-grid">
              {[...list].sort(byStatusThenName).map((s) => (
                <SchoolCard key={s.id} school={s} />
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
