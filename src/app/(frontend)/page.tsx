import Link from 'next/link'

import { Closing } from '@/components/Closing'
import { EnquiryForm } from '@/components/EnquiryForm'
import { LearnerRecord } from '@/components/LearnerRecord'
import { PromoBanner } from '@/components/PromoBanner'
import { DistrictSummary, MapLegend, SchoolMap } from '@/components/SchoolMap'
import { StoryCard } from '@/components/StoryCard'
import { appLinks } from '@/lib/appLinks'
import { getPayloadClient, mediaUrl } from '@/lib/payload'
import { activePromotions } from '@/lib/promotions'

export const dynamic = 'force-dynamic'

const defaultSteps = [
  { id: 'a', title: 'Your school joins', text: 'We set up your classes, learners and fee structure, term by term.' },
  { id: 'b', title: 'Parents pay from their phones', text: 'Airtel Money, TNM Mpamba or the bank. Each payment gets a numbered receipt at once.' },
  { id: 'c', title: 'The bursar sees every kwacha', text: 'Every receipt is filed under the right learner, with balances and reports ready.' },
]

export default async function HomePage() {
  const payload = await getPayloadClient()
  const [settings, partners, schools, stories, app] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings', depth: 1 }),
    payload.find({ collection: 'partners', limit: 12, depth: 1, overrideAccess: false }),
    payload.find({ collection: 'schools', limit: 1000, depth: 0, overrideAccess: false, select: { district: true, status: true } }),
    payload.find({ collection: 'stories', limit: 3, depth: 1, overrideAccess: false }),
    payload.findGlobal({ slug: 'app-links', depth: 1 }),
  ])
  const { googlePlayUrl } = appLinks(app)
  const [promotion] = await activePromotions()
  const steps = settings.steps?.length ? settings.steps : defaultSteps

  return (
    <>
      <section className="hero on-cover" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div>
            <h1 id="hero-title">
              Every school fee, <span className="ink">receipted and filed.</span>
            </h1>
            <p className="hero-lede">
              Parents pay from their phones. Smartfees writes the receipt and files it under the
              right learner, so your bursar knows who has paid without chasing slips.
            </p>
            <div className="hero-aside">
              <p className="channels">
                Paid with <strong>Airtel Money</strong>, <strong>TNM Mpamba</strong> or the{' '}
                <strong>bank</strong>
              </p>
              <Link className="arrow-link" href="/for-parents">
                Paying fees? How it works
              </Link>
            </div>
          </div>
          <div id="demo">
            <EnquiryForm
              type="demo"
              compact
              note="Leave your number and we will call to show your school how it works."
            />
          </div>
        </div>
      </section>

      {promotion && <PromoBanner promotion={promotion} />}

      <section className="section section-leaf" aria-labelledby="record-title">
        <div className="wrap record-grid">
          <LearnerRecord />
          <div>
            <div className="section-head">
              <h2 id="record-title">From slips and SMS to one record per learner.</h2>
            </div>
            <div className="points">
              <div className="point">
                <h3>A receipt for every payment</h3>
                <p>Each payment, big or small, gets a numbered receipt the parent keeps on their phone.</p>
              </div>
              <div className="point">
                <h3>Filed under the right learner</h3>
                <p>No more matching deposit slips and mobile money messages by hand at the end of term.</p>
              </div>
              <div className="point">
                <h3>Balances you can trust</h3>
                <p>See who has paid, who owes, and how much, class by class, whenever you need it.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="perforation perforation-on-yellow" aria-hidden="true" />

      <section className="section section-yellow" aria-labelledby="how-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="how-title">How it works</h2>
          </div>
          <ol className="stubs" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {steps.map((s) => (
              <li className="stub" key={s.id}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="channels-title">
        <div className="wrap two-col">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <h2 id="channels-title">Parents pay the way they already do.</h2>
            <p>No new account to open, no trip to the school office. Smartfees works with the mobile money and bank channels Malawian families use every day.</p>
          </div>
          <div className="channels-row">
            {partners.docs.length > 0
              ? partners.docs.map((p) => {
                  const logo = mediaUrl(p.logo, 'thumbnail')
                  return (
                    <span className="channel" key={p.id}>
                      {logo ? <img src={logo} alt="" /> : null}
                      {p.name}
                    </span>
                  )
                })
              : ['Airtel Money', 'TNM Mpamba', 'Bank deposit'].map((name) => (
                  <span className="channel" key={name}>
                    {name}
                  </span>
                ))}
          </div>
        </div>
      </section>

      <div className="perforation perforation-on-leaf" aria-hidden="true" style={{ backgroundColor: 'var(--pink)' }} />
      <section className="section section-pink" aria-labelledby="register-title">
        <div className="wrap map-grid">
          <div className="map-intro">
            <div className="section-head">
              <h2 id="register-title">Schools on Smartfees, across Malawi.</h2>
              <p>Schools already collecting fees with Smartfees, and schools being set up now.</p>
            </div>
            <MapLegend />
          </div>
          <SchoolMap schools={schools.docs} titleId="register-title" />
          <div className="map-list">
            <DistrictSummary schools={schools.docs} />
            <div className="actions" style={{ marginTop: 24 }}>
              <Link className="button" href="/schools">
                Find your school
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-leaf" aria-labelledby="parents-title">
        <div className="wrap split">
          <div>
            <h2 id="parents-title">Paying school fees? Do it from your phone.</h2>
            <p style={{ marginTop: 16, fontSize: '1.15rem', color: 'var(--muted)' }}>
              If your child&apos;s school is on Smartfees, pay with mobile money or the bank and get
              your receipt straight away.
            </p>
            <p className="pin-note">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="4" y="10" width="16" height="11" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
              </svg>
              Smartfees will never ask for your PIN.
            </p>
          </div>
          <div className="actions">
            <a className="button" href={googlePlayUrl} rel="noopener">
              Get it on Google Play
            </a>
            <Link className="button button-line" href="/for-parents">
              How to pay
            </Link>
          </div>
        </div>
      </section>

      {stories.docs.length > 0 && (
        <section className="section" aria-labelledby="stories-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="stories-title">Stories</h2>
            </div>
            <div className="receipts">
              {stories.docs.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Closing />
    </>
  )
}
