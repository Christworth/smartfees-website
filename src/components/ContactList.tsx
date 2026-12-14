import type { contactGroups } from '@/lib/contacts'

type Groups = ReturnType<typeof contactGroups>

/** Email contacts grouped by purpose. variant="footer" for the navy footer. */
export function ContactList({ groups, variant = 'page' }: { groups: Groups; variant?: 'page' | 'footer' }) {
  return (
    <dl className={`contact-list contact-list-${variant}`}>
      {groups.map((g) => (
        <div key={g.purpose}>
          <dt>{g.label}</dt>
          {g.emails.map((email) => (
            <dd key={email}>
              <a href={`mailto:${email}`}>{email}</a>
            </dd>
          ))}
        </div>
      ))}
    </dl>
  )
}
