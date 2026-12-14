'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import type { Promotion } from '@/payload-types'

const PAUSE_KEY = 'sf-promo-paused'

function ticker(p: Promotion): string[] {
  const items: string[] = []
  if (p.maxPercent) items.push(`Win up to ${p.maxPercent}% off Term 2 tuition`)
  if (p.bannerText) items.push(p.bannerText)
  for (const f of p.keyFacts ?? []) items.push(`${f.label}: ${f.value}`)
  items.push('See how it works')
  return items
}

/**
 * Animated promotion strip: a zooming coupon, a scrolling ticker and a nudging call to action.
 * Visitors can pause it (WCAG 2.2.2), and it stays still when the phone asks for reduced motion.
 */
export function PromoBanner({ promotion }: { promotion: Promotion }) {
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    try {
      if (window.localStorage.getItem(PAUSE_KEY) === '1') setPaused(true)
    } catch {
      /* storage unavailable: start playing */
    }
  }, [])

  const toggle = () => {
    setPaused((v) => {
      try {
        window.localStorage.setItem(PAUSE_KEY, v ? '0' : '1')
      } catch {
        /* ignore */
      }
      return !v
    })
  }

  const items = ticker(promotion)
  const href = `/promotions#${promotion.slug}`

  return (
    <aside className={`promo-strip${paused ? ' is-paused' : ''}`} aria-label="Promotion">
      <div className="wrap promo-strip-inner">
        <Link href={href} className="promo-coupon" aria-label={`${promotion.title}: see how it works`}>
          <span className="promo-coupon-upto">{promotion.active ? 'Up to' : 'Preview · up to'}</span>
          <span className="promo-coupon-big num">{promotion.maxPercent ?? 20}%</span>
          <span className="promo-coupon-off">off Term 2 tuition</span>
        </Link>

        <div className="promo-ticker">
          <p className="visually-hidden">{promotion.bannerText || promotion.headline}</p>
          <div className="promo-ticker-track" aria-hidden="true">
            {[0, 1].map((copy) => (
              <ul key={copy}>
                {items.map((t, i) => (
                  <li key={`${copy}-${i}`}>{t}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <Link className="button promo-cta" href={href} aria-label="See how the promotion works">
          <span className="cta-long">See how it works</span>
          <span className="cta-short">How it works</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
        <button
          type="button"
          className="promo-pause"
          onClick={toggle}
          aria-pressed={paused}
          aria-label={paused ? 'Play promotion animation' : 'Pause promotion animation'}
        >
          {paused ? (
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 5v14l12-7z" fill="currentColor" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" />
            </svg>
          )}
        </button>
      </div>
    </aside>
  )
}
