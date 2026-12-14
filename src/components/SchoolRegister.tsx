import { mediaUrl } from '@/lib/payload'
import type { School } from '@/payload-types'

const TYPE_LABEL: Record<NonNullable<School['schoolType']>, string> = {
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

export function SchoolRegister({ schools, empty }: { schools: School[]; empty: string }) {
  return (
    <div className="register">
      {schools.length === 0 ? (
        <p className="register-empty">{empty}</p>
      ) : (
        schools.map((s) => {
          const logo = mediaUrl(s.logo, 'thumbnail')
          return (
            <div className="register-row" key={s.id}>
              <span className="logo" aria-hidden="true">
                {logo ? <img src={logo} alt="" loading="lazy" /> : initials(s.name)}
              </span>
              <div>
                <div className="name">{s.name}</div>
                <div className="where">
                  {s.schoolType ? `${TYPE_LABEL[s.schoolType]} · ` : ''}
                  {s.district}
                  {s.region ? ` · ${s.region} Region` : ''}
                </div>
              </div>
              <span className={`status ${s.status === 'live' ? 'status-live' : ''}`}>
                {s.status === 'live' ? 'Live' : 'Onboarding'}
              </span>
            </div>
          )
        })
      )}
    </div>
  )
}
