import type { Metadata } from 'next'
import Link from 'next/link'

import { activePromotions, formatMWK } from '@/lib/promotions'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Promotions',
  description: 'Current Smartfees offers for parents and schools in Malawi.',
}

export default async function PromotionsPage() {
  const promotions = await activePromotions()

  if (promotions.length === 0) {
    return (
      <section className="page-head on-cover">
        <div className="wrap">
          <h1>Promotions</h1>
          <p>There are no promotions running right now. Check back soon.</p>
        </div>
      </section>
    )
  }

  return (
    <>
      {promotions.map((p, i) => (
        <article key={p.id} id={p.slug} className="promo">
          <section className="page-head on-cover">
            <div className="wrap promo-head">
              <div>
                {i === 0 && <p className="promo-kicker">Promotion</p>}
                {!p.active && (
                  <p className="preview-flag">Test site preview: not yet switched on for the live site</p>
                )}
                <h1>{p.headline}</h1>
                <p>{p.summary}</p>
                <div className="actions" style={{ marginTop: 28 }}>
                  <Link className="button header-cta" href="/schools">
                    Is my school on Smartfees?
                  </Link>
                  <Link className="button button-line" href="/download">
                    Get the app
                  </Link>
                </div>
              </div>
              {(p.maxPercent || p.fundAmount) && (
                <div className="coupon" aria-label="Offer summary">
                  {p.maxPercent ? (
                    <p className="coupon-big">
                      <span className="coupon-upto">up to</span>
                      <span className="num">{p.maxPercent}%</span>
                    </p>
                  ) : null}
                  <p className="coupon-line">off Term 2 tuition</p>
                  {p.fundAmount ? (
                    <p className="coupon-fund">
                      Fund <span className="num">{formatMWK(p.fundAmount)}</span>
                    </p>
                  ) : null}
                </div>
              )}
            </div>
          </section>

          {p.keyFacts && p.keyFacts.length > 0 && (
            <section className="section-leaf promo-facts-wrap">
              <div className="wrap">
                <dl className="promo-facts">
                  {p.keyFacts.map((f) => (
                    <div key={f.id}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          )}

          {p.steps && p.steps.length > 0 && (
            <section className="section section-yellow">
              <div className="wrap">
                <div className="section-head">
                  <h2>How it works</h2>
                </div>
                <ol className="stubs stubs-4" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                  {p.steps.map((s) => (
                    <li className="stub" key={s.id}>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          )}

          <section className="section section-leaf">
            <div className="wrap two-col">
              <div className="section-head">
                <h2>For schools</h2>
                <p>
                  Only learners at schools on Smartfees can take part. If your school is not on
                  Smartfees yet, request a demo and we will set you up before term starts.
                </p>
                <div className="actions" style={{ marginTop: 12 }}>
                  <Link className="button" href="/for-schools#demo">
                    Request a demo
                  </Link>
                </div>
              </div>
              {p.terms && p.terms.length > 0 && (
                <div className="terms-block">
                  <h2 id={`${p.slug}-terms`}>Terms and conditions</h2>
                  <ol className="terms-list">
                    {p.terms.map((t) => (
                      <li key={t.id}>{t.text}</li>
                    ))}
                  </ol>
                  {p.permitNumber && (
                    <p className="permit">
                      Run under Malawi Gaming and Lotteries Authority permit{' '}
                      <span className="num">{p.permitNumber}</span>.
                    </p>
                  )}
                  <p className="muted-note">
                    See also our <Link href="/privacy">Privacy notice</Link> and{' '}
                    <Link href="/terms">Terms of use</Link>.
                  </p>
                </div>
              )}
            </div>
          </section>
        </article>
      ))}
    </>
  )
}
