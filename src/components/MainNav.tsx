'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const items = [
  { href: '/for-schools', label: 'For schools' },
  { href: '/for-parents', label: 'For parents' },
  { href: '/schools', label: 'Schools' },
  { href: '/partners', label: 'Partners' },
  { href: '/stories', label: 'Stories' },
  { href: '/contact', label: 'Contact' },
]

export function MainNav() {
  const pathname = usePathname()
  return (
    <nav className="main-nav" aria-label="Main">
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={pathname.startsWith(item.href) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
