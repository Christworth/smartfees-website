import Link from 'next/link'

import type { Promotion } from '@/payload-types'

/** A torn-off coupon strip pointing to the promotions page. */
export function PromoBanner({ promotion }: { promotion: Promotion }) {
  return (
    <aside className="promo-banner" aria-label="Promotion">
      <div className="wrap promo-banner-inner">
        <span className="promo-tag">{promotion.active ? 'Promotion' : 'Preview'}</span>
        <p>{promotion.bannerText || promotion.headline}</p>
        <Link className="arrow-link" href={`/promotions#${promotion.slug}`}>
          See how it works
        </Link>
      </div>
    </aside>
  )
}
