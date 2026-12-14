'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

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
  const [open, setOpen] = useState(false)

  // Close the phone menu after navigating, and on Escape.
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <nav className="main-nav" aria-label="Main">
      <button
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="main-menu"
        onClick={() => setOpen((v) => !v)}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
        <span>{open ? 'Close' : 'Menu'}</span>
      </button>
      <ul id="main-menu" data-open={open}>
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} aria-current={pathname.startsWith(item.href) ? 'page' : undefined}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
