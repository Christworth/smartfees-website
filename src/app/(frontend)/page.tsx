import Link from 'next/link'

import { StoryCard } from '@/components/StoryCard'
import { getPayloadClient, mediaAlt, mediaUrl } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const payload = await getPayloadClient()
  const [settings, partners, schools, stories] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings', depth: 1 }),
    payload.find({ collection: 'partners', limit: 20, depth: 1, overrideAccess: false }),
    payload.find({
      collection: 'schools',
      where: { featured: { equals: true } },
      limit: 6,
      depth: 1,
      overrideAccess: false,
    }),
    payload.find({ collection: 'stories', limit: 3, depth: 1, overrideAccess: false }),
  ])
  const heroImage = mediaUrl(settings.heroImage, 'hero')

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>{settings.heroTitle}</h1>
            {settings.heroSubtitle && <p>{settings.heroSubtitle}</p>}
            <div className="hero-actions">
              <Link className="button" href="/for-schools">
                Request a demo
              </Link>
              <Link className="button button-ghost" href="/for-parents">
                How parents pay
              </Link>
            </div>
          </div>
          {heroImage && <img src={heroImage} alt={mediaAlt(settings.heroImage)} />}
        </div>
      </section>

      {settings.steps && settings.steps.length > 0 && (
        <section className="section">
          <div className="wrap">
            <h2>How it works</h2>
            <div className="grid steps">
              {settings.steps.map((s) => (
                <div className="step" key={s.id}>
                  <h3>{s.title}</h3>
                  <p className="muted">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {settings.stats && settings.stats.length > 0 && (
        <section className="section section-soft">
          <div className="wrap stats">
            {settings.stats.map((s) => (
              <div className="stat" key={s.id}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {partners.docs.length > 0 && (
        <section className="section">
          <div className="wrap">
            <h2>Pay through channels parents already use</h2>
            <div className="logo-strip">
              {partners.docs.map((p) => {
                const logo = mediaUrl(p.logo, 'thumbnail')
                return logo ? (
                  <img key={p.id} src={logo} alt={p.name} loading="lazy" />
                ) : (
                  <span key={p.id} className="badge">
                    {p.name}
                  </span>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {schools.docs.length > 0 && (
        <section className="section section-soft">
          <div className="wrap">
            <h2>Schools using Smartfees</h2>
            <div className="grid">
              {schools.docs.map((s) => (
                <div className="card" key={s.id}>
                  {mediaUrl(s.logo, 'thumbnail') && (
                    <div className="logo-tile">
                      <img src={mediaUrl(s.logo, 'thumbnail')!} alt="" loading="lazy" />
                    </div>
                  )}
                  <div className="card-body">
                    <h3>{s.name}</h3>
                    <p className="muted">{s.district}</p>
                  </div>
                </div>
              ))}
            </div>
            <p>
              <Link href="/schools">See all schools</Link>
            </p>
          </div>
        </section>
      )}

      {stories.docs.length > 0 && (
        <section className="section">
          <div className="wrap">
            <h2>Latest stories</h2>
            <div className="grid">
              {stories.docs.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section-soft">
        <div className="wrap">
          <h2>Get the Smartfees app</h2>
          <p className="muted">Pay fees, see receipts and track balances from your phone.</p>
          <Link className="button" href="/download">
            Download the app
          </Link>
        </div>
      </section>
    </>
  )
}
