import Link from 'next/link'

import { normalizeDistrict } from '@/lib/districts'
import { MALAWI_MAP } from '@/lib/malawiMap'
import type { School } from '@/payload-types'

type Counts = { live: number; onboarding: number }

/** Groups listed schools by official district name. Unrecognised districts are left off the map. */
export function countByDistrict(schools: Pick<School, 'district' | 'status'>[]) {
  const counts = new Map<string, Counts>()
  for (const s of schools) {
    const d = normalizeDistrict(s.district)
    if (!d) continue
    const c = counts.get(d) ?? { live: 0, onboarding: 0 }
    if (s.status === 'live') c.live++
    else c.onboarding++
    counts.set(d, c)
  }
  return counts
}

const plural = (n: number, word: string) => `${n} ${word}`

function describe(district: string, c: Counts) {
  const parts = []
  if (c.live) parts.push(plural(c.live, 'live'))
  if (c.onboarding) parts.push(plural(c.onboarding, 'onboarding'))
  return `${district}: ${parts.join(', ')}. Show schools in ${district}.`
}

/** Live: solid blue circle. Onboarding: open red diamond. Shape and fill both differ, not just colour. */
export function LiveSymbol({ x, y, n }: { x: number; y: number; n?: number }) {
  return (
    <g className="sym sym-live">
      <circle cx={x} cy={y} r={8} />
      {n && n > 1 ? (
        <text x={x} y={y + 3} textAnchor="middle">
          {n}
        </text>
      ) : null}
    </g>
  )
}

export function OnboardingSymbol({ x, y, n }: { x: number; y: number; n?: number }) {
  return (
    <g className="sym sym-onboarding">
      <path d={`M${x} ${y - 9.5}L${x + 9.5} ${y}L${x} ${y + 9.5}L${x - 9.5} ${y}Z`} />
      {n && n > 1 ? (
        <text x={x} y={y + 3} textAnchor="middle">
          {n}
        </text>
      ) : null}
    </g>
  )
}

export function MapLegend() {
  return (
    <ul className="map-legend">
      <li>
        <svg width="22" height="22" viewBox="-11 -11 22 22" aria-hidden="true">
          <LiveSymbol x={0} y={0} />
        </svg>
        Live: collecting fees on Smartfees
      </li>
      <li>
        <svg width="22" height="22" viewBox="-11 -11 22 22" aria-hidden="true">
          <OnboardingSymbol x={0} y={0} />
        </svg>
        Onboarding: being set up now
      </li>
    </ul>
  )
}

export function SchoolMap({ schools, titleId }: { schools: Pick<School, 'district' | 'status'>[]; titleId: string }) {
  const counts = countByDistrict(schools)
  const { width, height, country, districts, lakes } = MALAWI_MAP

  return (
    <figure className="school-map">
      <svg viewBox={`0 0 ${width} ${height}`} role="group" aria-labelledby={titleId}>
        <path className="map-country" d={country} />
        {lakes.map((l) => (
          <path key={l.name} className="map-water" d={l.d}>
            <title>{l.name}</title>
          </path>
        ))}
        {districts.map((d) => (
          <path key={d.name} className={`map-district${counts.has(d.name) ? ' has-schools' : ''}`} d={d.d}>
            <title>{d.name}</title>
          </path>
        ))}
        <text className="map-lake" x={181} y={322} textAnchor="middle" transform="rotate(80 181 322)">
          Lake Malawi
        </text>
        {districts.map((d) => {
          const c = counts.get(d.name)
          if (!c) return null
          const both = c.live > 0 && c.onboarding > 0
          return (
            <Link
              key={d.name}
              href={`/schools?q=${encodeURIComponent(d.name)}`}
              aria-label={describe(d.name, c)}
              className="map-marker"
            >
              <title>{describe(d.name, c).replace(/ Show schools.*$/, '')}</title>
              <circle className="hit" cx={d.x} cy={d.y} r={23} />
              {c.live > 0 && <LiveSymbol x={both ? d.x - 10 : d.x} y={d.y} n={c.live} />}
              {c.onboarding > 0 && <OnboardingSymbol x={both ? d.x + 10 : d.x} y={d.y} n={c.onboarding} />}
            </Link>
          )
        })}
      </svg>
      <figcaption>
        <p>
        District boundaries:{' '}
        <a href="https://www.geoboundaries.org" rel="noopener">
          geoBoundaries
        </a>{' '}
        (CC BY 4.0). Lakes: Natural Earth.
        </p>
      </figcaption>
    </figure>
  )
}

/** Text version of the map, for screen readers and quick scanning. */
export function DistrictSummary({ schools }: { schools: Pick<School, 'district' | 'status'>[] }) {
  const rows = [...countByDistrict(schools).entries()].sort(
    (a, b) => b[1].live + b[1].onboarding - (a[1].live + a[1].onboarding) || a[0].localeCompare(b[0]),
  )
  if (rows.length === 0) return <p className="map-empty">The first schools are being set up now. Yours could be next.</p>
  return (
    <ul className="district-summary">
      {rows.map(([district, c]) => (
        <li key={district}>
          <Link href={`/schools?q=${encodeURIComponent(district)}`}>{district}</Link>
          <span>
            {c.live > 0 && <span className="count-live">{c.live} live</span>}
            {c.onboarding > 0 && <span className="count-onboarding">{c.onboarding} onboarding</span>}
          </span>
        </li>
      ))}
    </ul>
  )
}
